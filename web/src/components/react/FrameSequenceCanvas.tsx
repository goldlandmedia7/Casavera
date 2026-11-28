import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

interface FrameSequenceProps {
  desktopFrameCount: number;
  desktopFrameCounts?: number[];
  mobileFrameCount: number;
  desktopUrlBases: string[];
  mobileUrlBase?: string;
  mobileUrlBases?: string[];
  mobileFrameCounts?: number[];
  extension?: string;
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
 * High-FPS 3D frame sequence engine:
 * - Off-main-thread `img.decode()` + `ImageBitmap` pre-decoding (zero drawImage stutter)
 * - Two-tier priority loading (keyframes first, dense backfill second)
 * - GPU-composited `translate3d` cursor parallax (zero canvas redraws on mouse move)
 * - Cached scroll bounds (zero layout thrashing during scroll / Auto Tour)
 * - Delta-time normalized exponential smoothing (locked smoothness across 60Hz/120Hz)
 */
export default function FrameSequenceCanvas({
  desktopFrameCount,
  desktopFrameCounts,
  mobileFrameCount,
  desktopUrlBases,
  mobileUrlBase,
  mobileUrlBases,
  mobileFrameCounts,
  extension = '.webp',
  className = '',
}: FrameSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(FrameSource | undefined)[]>([]);
  const totalFramesRef = useRef<number>(0);
  const maxProgressRef = useRef<number>(1);
  const canvasSizeRef = useRef({ w: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll();
  const targetFrame = useRef(0);
  const currentFrame = useRef(0);
  const lastDrawnFrame = useRef(-1);
  const rafRef = useRef<number | undefined>(undefined);

  const findNearestLoaded = useCallback((target: number): FrameSource | null => {
    const imgs = framesRef.current;
    const len = imgs.length;
    if (len === 0) return null;

    const clamped = Math.max(0, Math.min(len - 1, target));
    const exact = imgs[clamped];
    if (isReadyFrame(exact)) return exact;

    for (let offset = 1; offset < len; offset++) {
      const right = clamped + offset;
      if (right < len && isReadyFrame(imgs[right])) return imgs[right]!;
      const left = clamped - offset;
      if (left >= 0 && isReadyFrame(imgs[left])) return imgs[left]!;
    }
    return null;
  }, []);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const src = findNearestLoaded(frameIndex);
      if (!src) return;

      const { w: targetW, h: targetH } = canvasSizeRef.current;
      if (targetW === 0 || targetH === 0) return;

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';

      const scale = Math.max(targetW / src.width, targetH / src.height);
      const drawW = src.width * scale;
      const drawH = src.height * scale;
      const x = (targetW - drawW) * 0.5;
      const y = (targetH - drawH) * 0.5;

      ctx.drawImage(src, x, y, drawW, drawH);
    },
    [findNearestLoaded]
  );

  // Cache scroll bounds & canvas physical dimensions without layout thrashing during scroll
  useEffect(() => {
    const updateMetrics = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const rect = canvas.getBoundingClientRect();
        canvasSizeRef.current = {
          w: Math.round(rect.width * dpr),
          h: Math.round(rect.height * dpr),
        };
      }
      const H = document.documentElement.scrollHeight;
      const h = window.innerHeight;
      const footer = document.querySelector('footer');
      const F = footer ? footer.offsetHeight : 0;
      if (H - h > 0) {
        maxProgressRef.current = Math.max(0.1, 1 - F / (H - h));
      }
    };

    updateMetrics();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateMetrics) : null;
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    window.addEventListener('resize', updateMetrics, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, []);

  // Two-tier priority image loader with off-main-thread decode + ImageBitmap
  useEffect(() => {
    let isMounted = true;
    const mediaQuery = window.matchMedia('(min-width: 1025px)');

    const loadSingleFrame = async (base: string, index: number): Promise<FrameSource | undefined> => {
      const padded = index.toString().padStart(3, '0');
      const img = new Image();
      img.decoding = 'async';
      img.src = `${base}${padded}${extension}`;

      const ok = await new Promise<boolean>((resolve) => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
      });
      if (!ok || !isMounted) return undefined;

      try {
        if ('decode' in img) await img.decode();
        if (typeof createImageBitmap === 'function') {
          return await createImageBitmap(img);
        }
      } catch {
        // Fallback to decoded HTMLImageElement
      }
      return img;
    };

    const loadImages = async (isDesktop: boolean) => {
      let count = mobileFrameCount;
      let base = mobileUrlBase || '';

      if (isDesktop && desktopUrlBases && desktopUrlBases.length > 0) {
        count = desktopFrameCount;
        const visitCount = parseInt(sessionStorage.getItem('desktopAnimVisitCount') || '0', 10);
        const nextIndex = visitCount % desktopUrlBases.length;
        base = desktopUrlBases[nextIndex];
        if (desktopFrameCounts && desktopFrameCounts[nextIndex]) {
          count = desktopFrameCounts[nextIndex];
        }
        sessionStorage.setItem('desktopAnimVisitCount', (visitCount + 1).toString());
      } else if (!isDesktop && mobileUrlBases && mobileUrlBases.length > 0) {
        const visitCount = parseInt(sessionStorage.getItem('mobileAnimVisitCount') || '0', 10);
        const nextIndex = visitCount % mobileUrlBases.length;
        base = mobileUrlBases[nextIndex];
        if (mobileFrameCounts && mobileFrameCounts[nextIndex]) {
          count = mobileFrameCounts[nextIndex];
        }
        sessionStorage.setItem('mobileAnimVisitCount', (visitCount + 1).toString());
      }

      setLoaded(false);
      // Close any previous ImageBitmaps cleanly
      framesRef.current.forEach((f) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) f.close();
      });
      framesRef.current = new Array(count);
      totalFramesRef.current = count;
      lastDrawnFrame.current = -1;

      const firstFrame = await loadSingleFrame(base, 0);
      if (!isMounted) return;
      if (firstFrame) framesRef.current[0] = firstFrame;
      setLoaded(true);
      drawFrame(0);

      const keyframeIndices: number[] = [];
      const fillIndices: number[] = [];
      for (let i = 1; i < count; i++) {
        if (i % 10 === 0) keyframeIndices.push(i);
        else fillIndices.push(i);
      }

      const runPool = async (indices: number[], concurrency: number) => {
        let cursor = 0;
        const worker = async () => {
          while (cursor < indices.length && isMounted) {
            const idx = indices[cursor++];
            const frame = await loadSingleFrame(base, idx);
            if (isMounted && frame) {
              framesRef.current[idx] = frame;
              if (Math.abs(Math.round(currentFrame.current) - idx) <= 1) {
                drawFrame(Math.round(currentFrame.current));
              }
            }
          }
        };
        await Promise.all(Array.from({ length: concurrency }, worker));
      };

      await runPool(keyframeIndices, 6);
      if (!isMounted) return;
      await runPool(fillIndices, 6);
    };

    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (!isMounted) return;
      loadImages(e.matches);
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      isMounted = false;
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [
    desktopFrameCount,
    desktopFrameCounts,
    mobileFrameCount,
    desktopUrlBases,
    mobileUrlBase,
    mobileUrlBases,
    mobileFrameCounts,
    extension,
    drawFrame,
  ]);

  // GPU-composited 3D cursor parallax (zero 2D canvas redraws!)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafParallax: number | undefined;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${(-cx * 14).toFixed(2)}px, ${(-cy * 10).toFixed(2)}px, 0) scale(1.03)`;
      }
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        rafParallax = requestAnimationFrame(tick);
      } else {
        rafParallax = undefined;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!rafParallax) rafParallax = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafParallax) cancelAnimationFrame(rafParallax);
    };
  }, []);

  // Map scroll progress to target frame (zero layout reads!)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = totalFramesRef.current;
    if (!loaded || count === 0) return;
    const maxProgress = maxProgressRef.current;
    const normalizedProgress = maxProgress > 0 ? Math.min(1, latest / maxProgress) : latest;
    targetFrame.current = Math.min(count - 1, Math.max(0, normalizedProgress * (count - 1)));
  });

  // Delta-time normalized smooth cinematic loop
  useEffect(() => {
    if (!loaded) return;
    let prevTime = performance.now();

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      // Smooth frame-rate independent exponential damping
      const alpha = 1 - Math.exp(-9.5 * dt);
      currentFrame.current += (targetFrame.current - currentFrame.current) * alpha;

      const frameToDraw = Math.round(currentFrame.current);
      if (frameToDraw !== lastDrawnFrame.current) {
        drawFrame(frameToDraw);
        lastDrawnFrame.current = frameToDraw;

        const total = totalFramesRef.current || 1;
        window.dispatchEvent(
          new CustomEvent('casavera:frame', {
            detail: {
              frame: frameToDraw + 1,
              total,
              progress: frameToDraw / Math.max(1, total - 1),
            },
          })
        );
      }

      rafRef.current = requestAnimationFrame(renderLoop);
    };

    rafRef.current = requestAnimationFrame(renderLoop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame]);

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <div
        ref={parallaxRef}
        className="w-full h-full will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.03)' }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.96) contrast(1.06) saturate(1.03)' }}
        />
      </div>

      {/* Adaptive Deep Forest / Warm Alabaster atmospheric scrim */}
      <div className="absolute inset-0 canvas-scrim" />

      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink z-10">
          <span className="text-brass-light text-xs tracking-[0.28em] uppercase">
            Preparing 3D Walkthrough
          </span>
        </div>
      )}
    </div>
  );
}
