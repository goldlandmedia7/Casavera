'use client';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

export interface ArchitecturalFrameSequenceProps {
  /** Base URL path up to frame number, e.g. "/casavera/room-build/frames/frame-" */
  urlBase?: string;
  /** 1-based inclusive start frame (default 1) */
  startFrame?: number;
  /** 1-based inclusive end frame (default 25) */
  endFrame?: number;
  /** File extension (default ".webp") */
  extension?: string;
  /** External container ref to track scroll progress against; if omitted, uses own wrapper */
  scrollTargetRef?: React.RefObject<HTMLElement | null>;
  /** Optional callback whenever active 1-based frame & normalized progress [0..1] change */
  onFrameChange?: (frame: number, progress: number) => void;
  /** Accessible description of the architectural sequence */
  ariaLabel?: string;
  className?: string;
}

type FrameSource = ImageBitmap | HTMLImageElement;

function isReadyFrame(src: FrameSource | undefined): src is FrameSource {
  if (!src) return false;
  if (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap) {
    return src.width > 0 && src.height > 0;
  }
  const img = src as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
}

/**
 * Scroll-synchronized 2D canvas sequence renderer for CASAVERA's 1280x720 WebP frames.
 * Features:
 * - Smooth crossfade blending between adjacent frames for silky motion across 25 frames
 * - Progressive keyframe-first preloading + off-main-thread decoding
 * - ResizeObserver redraws so canvas is always crisp and visible
 * - Automatic scroll offset selection (sticky container vs inline viewport transit)
 */
export default function ArchitecturalFrameSequence({
  urlBase = '/casavera/room-build/frames/frame-',
  startFrame = 1,
  endFrame = 25,
  extension = '.webp',
  scrollTargetRef,
  onFrameChange,
  ariaLabel = 'Casavera architectural room transformation sequence',
  className = '',
}: ArchitecturalFrameSequenceProps) {
  const localRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(FrameSource | undefined)[]>([]);
  const totalCount = Math.max(1, endFrame - startFrame + 1);

  const [firstLoaded, setFirstLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const lastDrawnValRef = useRef(-1);
  const rafRef = useRef<number | undefined>(undefined);
  const onFrameChangeRef = useRef(onFrameChange);
  onFrameChangeRef.current = onFrameChange;

  const effectiveTarget = scrollTargetRef ?? localRef;
  const scrollOffset: ['start start', 'end end'] | ['start end', 'end start'] =
    scrollTargetRef ? ['start start', 'end end'] : ['start end', 'end start'];

  const { scrollYProgress } = useScroll({
    target: effectiveTarget as React.RefObject<HTMLElement>,
    offset: scrollOffset,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const findNearestLoaded = useCallback((idx: number): FrameSource | null => {
    const arr = framesRef.current;
    const len = arr.length;
    if (len === 0) return null;
    const clamped = Math.max(0, Math.min(len - 1, idx));
    if (isReadyFrame(arr[clamped])) return arr[clamped]!;
    for (let d = 1; d < len; d++) {
      if (clamped + d < len && isReadyFrame(arr[clamped + d])) return arr[clamped + d]!;
      if (clamped - d >= 0 && isReadyFrame(arr[clamped - d])) return arr[clamped - d]!;
    }
    return null;
  }, []);

  const drawBlendedFrame = useCallback(
    (floatIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const clamped = Math.max(0, Math.min(totalCount - 1, floatIdx));
      const idxA = Math.floor(clamped);
      const idxB = Math.min(totalCount - 1, idxA + 1);
      const frac = clamped - idxA;

      const srcA = findNearestLoaded(idxA);
      const srcB = findNearestLoaded(idxB);
      if (!srcA && !srcB) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const drawSrc = (src: FrameSource, alpha: number) => {
        ctx.globalAlpha = alpha;
        const scale = Math.max(targetW / src.width, targetH / src.height);
        const drawW = src.width * scale;
        const drawH = src.height * scale;
        const x = (targetW - drawW) * 0.5;
        const y = (targetH - drawH) * 0.5;
        ctx.drawImage(src, x, y, drawW, drawH);
      };

      if (srcA) drawSrc(srcA, 1);
      if (srcB && srcB !== srcA && frac > 0.01) {
        drawSrc(srcB, frac);
      }
      ctx.globalAlpha = 1;
    },
    [findNearestLoaded, totalCount]
  );

  // Progressive keyframe-first loader
  useEffect(() => {
    let mounted = true;
    framesRef.current = new Array(totalCount);
    lastDrawnValRef.current = -1;

    const loadOne = async (frameNum: number): Promise<FrameSource | undefined> => {
      const padded = frameNum.toString().padStart(3, '0');
      const img = new Image();
      img.decoding = 'async';
      img.src = `${urlBase}${padded}${extension}`;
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
      const initialIdx = reducedMotion ? totalCount - 1 : 0;
      const first = await loadOne(startFrame + initialIdx);
      if (!mounted) return;
      if (first) {
        framesRef.current[initialIdx] = first;
        setFirstLoaded(true);
        drawBlendedFrame(initialIdx);
      }

      if (reducedMotion) return;

      const priority: number[] = [];
      const rest: number[] = [];
      for (let i = 1; i < totalCount; i++) {
        if (i % 4 === 0 || i === totalCount - 1) priority.push(i);
        else rest.push(i);
      }

      const loadBatch = async (indices: number[], concurrency: number) => {
        let cursor = 0;
        const worker = async () => {
          while (cursor < indices.length && mounted) {
            const localIdx = indices[cursor++];
            const src = await loadOne(startFrame + localIdx);
            if (mounted && src) {
              framesRef.current[localIdx] = src;
              if (Math.abs(currentIndexRef.current - localIdx) <= 1.5) {
                drawBlendedFrame(currentIndexRef.current);
              }
            }
          }
        };
        await Promise.all(Array.from({ length: concurrency }, worker));
      };

      await loadBatch(priority, 4);
      if (!mounted) return;
      await loadBatch(rest, 4);
    };

    run();

    const ro =
      typeof ResizeObserver !== 'undefined' && canvasRef.current
        ? new ResizeObserver(() => drawBlendedFrame(currentIndexRef.current))
        : null;
    if (ro && canvasRef.current) ro.observe(canvasRef.current);

    return () => {
      mounted = false;
      ro?.disconnect();
      framesRef.current.forEach((f) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) f.close();
      });
    };
  }, [urlBase, startFrame, endFrame, totalCount, extension, reducedMotion, drawBlendedFrame]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion) return;
    const clamped = Math.max(0, Math.min(1, latest));
    targetIndexRef.current = clamped * (totalCount - 1);
    onFrameChangeRef.current?.(
      startFrame + Math.round(targetIndexRef.current),
      clamped
    );
  });

  // Smooth rAF interpolation + crossfade loop
  useEffect(() => {
    if (!firstLoaded || reducedMotion) return;
    let prev = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const alpha = 1 - Math.exp(-10 * dt);
      currentIndexRef.current += (targetIndexRef.current - currentIndexRef.current) * alpha;

      if (Math.abs(currentIndexRef.current - lastDrawnValRef.current) > 0.004) {
        drawBlendedFrame(currentIndexRef.current);
        lastDrawnValRef.current = currentIndexRef.current;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [firstLoaded, reducedMotion, drawBlendedFrame]);

  const initialPreviewSrc = `${urlBase}${(reducedMotion ? endFrame : startFrame)
    .toString()
    .padStart(3, '0')}${extension}`;

  const posClass =
    className.includes('absolute') || className.includes('fixed') ? '' : 'relative';

  return (
    <div ref={localRef} className={`${posClass} w-full h-full overflow-hidden bg-[#0E2920] ${className}`}>
      <img
        src={initialPreviewSrc}
        alt={ariaLabel}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        decoding="async"
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        className={`relative z-10 w-full h-full block object-cover transition-opacity duration-300 ${
          firstLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
