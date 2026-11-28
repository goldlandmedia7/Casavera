'use client';
/**
 * HybridExperienceCanvas — Unified 2-Stage Homepage 3D Experience
 *
 * Stage A (progress 0.00 -> 0.48): Habitat-inspired layer-by-layer transformation
 *   - Direct-frame ImageBitmap 2D canvas over 25 photorealistic 1280x720 WebP frames
 *   - Zero ghosting/smearing, keyframe-first preloading, subtle GPU cursor parallax
 *
 * Stage B (progress 0.48 -> 1.00): Poché-inspired eye-level WebGL walkthrough
 *   - Seamless dissolve (0.45 -> 0.51) into InteriorScene reconstructing the same residence
 *   - Deferred WebGL mount after Stage A first frame paints
 *
 * Emits `casavera:frame` ({ frame: 1..300, total: 300, progress: 0..1 }) for HUD & ChapterDots.
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import InteriorScene from './InteriorScene';

const STAGE_A_COUNT = 25;
const STAGE_A_BASE = '/assets/casavera-reference/room-build/frame-';
const STAGE_SPLIT = 0.58;
const DISSOLVE_HALF = 0.03; // 0.55 -> 0.61 smooth dissolve into Stage B walkthrough

type FrameSource = ImageBitmap | HTMLImageElement;

function isReadyFrame(src: FrameSource | undefined): src is FrameSource {
  if (!src) return false;
  if (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap) {
    return src.width > 0 && src.height > 0;
  }
  const img = src as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
}

export default function HybridExperienceCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(FrameSource | undefined)[]>(new Array(STAGE_A_COUNT));

  const maxProgressRef = useRef(1);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const stageBProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const lastDispatchedFrameRef = useRef(-1);

  const [firstLoaded, setFirstLoaded] = useState(false);
  const [mountWebGL, setMountWebGL] = useState(false);
  const [stageBOpacity, setStageBOpacity] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cache scroll bounds (footer excluded) without layout thrashing
  useEffect(() => {
    const updateMetrics = () => {
      const H = document.documentElement.scrollHeight;
      const h = window.innerHeight;
      const footer = document.querySelector('footer');
      const F = footer ? footer.offsetHeight : 0;
      if (H - h > 0) {
        maxProgressRef.current = Math.max(0.1, 1 - F / (H - h));
      }
    };
    updateMetrics();
    window.addEventListener('resize', updateMetrics, { passive: true });
    return () => window.removeEventListener('resize', updateMetrics);
  }, []);

  const findNearestLoaded = useCallback((idx: number): FrameSource | null => {
    const arr = framesRef.current;
    const clamped = Math.max(0, Math.min(STAGE_A_COUNT - 1, idx));
    if (isReadyFrame(arr[clamped])) return arr[clamped]!;
    for (let d = 1; d < STAGE_A_COUNT; d++) {
      if (clamped + d < STAGE_A_COUNT && isReadyFrame(arr[clamped + d])) return arr[clamped + d]!;
      if (clamped - d >= 0 && isReadyFrame(arr[clamped - d])) return arr[clamped - d]!;
    }
    return null;
  }, []);

  // Direct crisp frame draw (zero ghosting/smearing)
  const drawFrame = useCallback(
    (frameIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const src = findNearestLoaded(frameIdx);
      if (!src) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const scale = Math.max(targetW / src.width, targetH / src.height);
      const drawW = src.width * scale;
      const drawH = src.height * scale;
      const x = (targetW - drawW) * 0.5;
      const y = (targetH - drawH) * 0.5;

      ctx.drawImage(src, x, y, drawW, drawH);
    },
    [findNearestLoaded]
  );

  // Keyframe-first progressive loader for Stage A (25 WebPs, 1.35 MB total)
  useEffect(() => {
    let mounted = true;

    const loadOne = async (num: number): Promise<FrameSource | undefined> => {
      const padded = num.toString().padStart(3, '0');
      const img = new Image();
      img.decoding = 'async';
      img.src = `${STAGE_A_BASE}${padded}.webp`;
      const ok = await new Promise<boolean>((res) => {
        img.onload = () => res(true);
        img.onerror = () => res(false);
      });
      if (!ok || !mounted) return undefined;
      try {
        if ('decode' in img) await img.decode();
        if (typeof createImageBitmap === 'function') {
          return await createImageBitmap(img);
        }
      } catch {
        // Fallback to HTMLImageElement
      }
      return img;
    };

    const run = async () => {
      const firstNum = reducedMotion ? STAGE_A_COUNT : 1;
      const first = await loadOne(firstNum);
      if (!mounted) return;
      if (first) {
        framesRef.current[firstNum - 1] = first;
        setFirstLoaded(true);
        drawFrame(firstNum - 1);
      }

      if (reducedMotion) return;

      // Defer Stage B WebGL chunk hydration until Stage A first frame is painted
      setTimeout(() => {
        if (mounted) setMountWebGL(true);
      }, 450);

      const priority = [4, 8, 12, 16, 20, 24];
      const rest: number[] = [];
      for (let i = 1; i < STAGE_A_COUNT; i++) {
        if (!priority.includes(i)) rest.push(i);
      }

      const loadPool = async (indices: number[], concurrency: number) => {
        let cursor = 0;
        const worker = async () => {
          while (cursor < indices.length && mounted) {
            const idx = indices[cursor++];
            const src = await loadOne(idx + 1);
            if (mounted && src) {
              framesRef.current[idx] = src;
              if (lastDrawnFrameRef.current === idx) {
                drawFrame(idx);
              }
            }
          }
        };
        await Promise.all(Array.from({ length: concurrency }, worker));
      };

      await loadPool(priority, 4);
      if (!mounted) return;
      await loadPool(rest, 4);
    };

    run();

    const ro =
      typeof ResizeObserver !== 'undefined' && canvasRef.current
        ? new ResizeObserver(() => drawFrame(Math.max(0, lastDrawnFrameRef.current)))
        : null;
    if (ro && canvasRef.current) ro.observe(canvasRef.current);

    return () => {
      mounted = false;
      ro?.disconnect();
      framesRef.current.forEach((f) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) f.close();
      });
    };
  }, [reducedMotion, drawFrame]);

  // GPU cursor parallax on Stage A wrapper
  useEffect(() => {
    if (reducedMotion) return;
    let raf: number | undefined;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${(-cx * 12).toFixed(2)}px, ${(-cy * 8).toFixed(2)}px, 0) scale(1.03)`;
      }
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = undefined;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion) return;
    const maxP = maxProgressRef.current;
    targetProgressRef.current = Math.max(0, Math.min(1, maxP > 0 ? latest / maxP : latest));
  });

  // Unified delta-time animation & telemetry loop
  useEffect(() => {
    if (!firstLoaded || reducedMotion) return;
    let prev = performance.now();
    let raf: number;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const alpha = 1 - Math.exp(-9.5 * dt);
      smoothProgressRef.current += (targetProgressRef.current - smoothProgressRef.current) * alpha;
      const p = smoothProgressRef.current;

      // Stage A frame index [0..24] mapped to [0 .. STAGE_SPLIT]
      const stageAProgress = Math.min(1, p / STAGE_SPLIT);
      const frameIdx = Math.round(stageAProgress * (STAGE_A_COUNT - 1));
      if (frameIdx !== lastDrawnFrameRef.current && p <= STAGE_SPLIT + DISSOLVE_HALF) {
        drawFrame(frameIdx);
        lastDrawnFrameRef.current = frameIdx;
      }

      // Stage B WebGL progress [0..1] mapped to [STAGE_SPLIT .. 1]
      stageBProgressRef.current = Math.max(0, Math.min(1, (p - STAGE_SPLIT) / (1 - STAGE_SPLIT)));

      // Smooth dissolve opacity around STAGE_SPLIT (0.45 -> 0.51)
      const dissolve = Math.max(
        0,
        Math.min(1, (p - (STAGE_SPLIT - DISSOLVE_HALF)) / (DISSOLVE_HALF * 2))
      );
      setStageBOpacity((prevOp) => (Math.abs(prevOp - dissolve) > 0.01 ? dissolve : prevOp));

      // Emit unified casavera:frame telemetry (1..300)
      const hudFrame = Math.round(p * 299);
      if (hudFrame !== lastDispatchedFrameRef.current) {
        lastDispatchedFrameRef.current = hudFrame;
        window.dispatchEvent(
          new CustomEvent('casavera:frame', {
            detail: { frame: hudFrame + 1, total: 300, progress: p },
          })
        );
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [firstLoaded, reducedMotion, drawFrame]);

  return (
    <div className={`pointer-events-none overflow-hidden bg-[#0E2920] ${className}`}>
      {/* STAGE A — Habitat 25-Frame Photorealistic Canvas */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{
          transform: 'translate3d(0, 0, 0) scale(1.03)',
          opacity: 1 - stageBOpacity,
        }}
      >
        <img
          src={`${STAGE_A_BASE}${reducedMotion ? '025' : '001'}.webp`}
          alt="Casavera luxury residence architectural transformation"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <canvas
          ref={canvasRef}
          className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${
            firstLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* STAGE B — Poché Eye-Level Real-Time Three.js Residence */}
      {mountWebGL && !reducedMotion && stageBOpacity > 0.005 && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{ opacity: stageBOpacity }}
        >
          <InteriorScene
            className="w-full h-full"
            externalProgressRef={stageBProgressRef}
            emitEvents={false}
          />
        </div>
      )}

      {/* Adaptive Deep Forest / Warm Alabaster atmospheric scrim */}
      <div className="absolute inset-0 z-20 canvas-scrim" />
    </div>
  );
}
