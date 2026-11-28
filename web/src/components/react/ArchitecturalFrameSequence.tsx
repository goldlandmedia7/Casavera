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
 * Scroll-synchronized 2D canvas sequence renderer for CASAVERA's 1280x720 WebP architectural frames.
 * Uses progressive keyframe-first preloading, off-main-thread decoding, rAF interpolation,
 * and a static fallback for `prefers-reduced-motion: reduce`.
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
  const lastDrawnRef = useRef(-1);
  const rafRef = useRef<number | undefined>(undefined);
  const onFrameChangeRef = useRef(onFrameChange);
  onFrameChangeRef.current = onFrameChange;

  const effectiveTarget = scrollTargetRef ?? localRef;
  const { scrollYProgress } = useScroll({
    target: effectiveTarget as React.RefObject<HTMLElement>,
    offset: ['start start', 'end end'],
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

  const drawFrame = useCallback(
    (localIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const src = findNearestLoaded(localIdx);
      if (!src) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Cover fit preserving 16:9 aspect ratio cleanly
      const scale = Math.max(targetW / src.width, targetH / src.height);
      const drawW = src.width * scale;
      const drawH = src.height * scale;
      const x = (targetW - drawW) * 0.5;
      const y = (targetH - drawH) * 0.5;

      ctx.drawImage(src, x, y, drawW, drawH);
    },
    [findNearestLoaded]
  );

  // Progressive keyframe-first loader
  useEffect(() => {
    let mounted = true;
    framesRef.current = new Array(totalCount);
    lastDrawnRef.current = -1;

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
      // Load first frame (and last frame if reduced motion) immediately
      const initialIdx = reducedMotion ? totalCount - 1 : 0;
      const first = await loadOne(startFrame + initialIdx);
      if (!mounted) return;
      if (first) {
        framesRef.current[initialIdx] = first;
        setFirstLoaded(true);
        drawFrame(initialIdx);
      }

      if (reducedMotion) return;

      // Priority keyframes (every 4th frame) then fill remaining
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
              if (Math.abs(Math.round(currentIndexRef.current) - localIdx) <= 1) {
                drawFrame(Math.round(currentIndexRef.current));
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

    const onResize = () => {
      if (lastDrawnRef.current >= 0) drawFrame(lastDrawnRef.current);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      mounted = false;
      window.removeEventListener('resize', onResize);
      framesRef.current.forEach((f) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) f.close();
      });
    };
  }, [urlBase, startFrame, endFrame, totalCount, extension, reducedMotion, drawFrame]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion) return;
    const clamped = Math.max(0, Math.min(1, latest));
    targetIndexRef.current = clamped * (totalCount - 1);
    onFrameChangeRef.current?.(
      startFrame + Math.round(targetIndexRef.current),
      clamped
    );
  });

  // Smooth rAF interpolation loop
  useEffect(() => {
    if (!firstLoaded || reducedMotion) return;
    let prev = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const alpha = 1 - Math.exp(-12 * dt);
      currentIndexRef.current += (targetIndexRef.current - currentIndexRef.current) * alpha;
      const idx = Math.round(currentIndexRef.current);
      if (idx !== lastDrawnRef.current) {
        drawFrame(idx);
        lastDrawnRef.current = idx;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [firstLoaded, reducedMotion, drawFrame]);

  const fallbackSrc = `${urlBase}${endFrame.toString().padStart(3, '0')}${extension}`;

  return (
    <div ref={localRef} className={`relative w-full h-full overflow-hidden bg-[#0E2920] ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        className="w-full h-full block object-cover"
      />
      {!firstLoaded && (
        <img
          src={fallbackSrc}
          alt={ariaLabel}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
