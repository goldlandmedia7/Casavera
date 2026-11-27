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

/**
 * Deep-module 3D frame sequence engine:
 * - Two-tier priority preloading (keyframes first, then dense backfill)
 * - Nearest-loaded-frame fallback so fast scrubbing never stalls
 * - High-DPI physical pixel canvas rendering with ResizeObserver
 * - Subtle 3D cursor parallax depth response
 * - Broadcasts `casavera:frame` telemetry for HUD & SpatialHotspots sync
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
  const imagesRef = useRef<(HTMLImageElement | undefined)[]>([]);
  const totalFramesRef = useRef<number>(0);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll();
  const targetFrame = useRef(0);
  const currentFrame = useRef(0);
  const lastDrawnFrame = useRef(-1);
  const rafRef = useRef<number | undefined>(undefined);

  // Subtle 3D cursor parallax state (smoothed in rAF loop)
  const targetParallax = useRef({ x: 0, y: 0 });
  const currentParallax = useRef({ x: 0, y: 0 });

  const findNearestLoaded = useCallback((target: number): HTMLImageElement | null => {
    const imgs = imagesRef.current;
    const len = imgs.length;
    if (len === 0) return null;

    const clamped = Math.max(0, Math.min(len - 1, target));
    const exact = imgs[clamped];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;

    for (let offset = 1; offset < len; offset++) {
      const right = clamped + offset;
      if (right < len) {
        const imgR = imgs[right];
        if (imgR && imgR.complete && imgR.naturalWidth > 0) return imgR;
      }
      const left = clamped - offset;
      if (left >= 0) {
        const imgL = imgs[left];
        if (imgL && imgL.complete && imgL.naturalWidth > 0) return imgL;
      }
    }
    return null;
  }, []);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const img = findNearestLoaded(frameIndex);
      if (!img) return;

      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2.5) : 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Slight 1.025 overscan allows smooth cursor parallax without edge gaps
      const overscan = 1.025;
      const scale = Math.max(targetW / img.width, targetH / img.height) * overscan;
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const maxShiftX = (drawW - targetW) * 0.45;
      const maxShiftY = (drawH - targetH) * 0.45;

      const x = (targetW - drawW) / 2 - currentParallax.current.x * maxShiftX;
      const y = (targetH - drawH) / 2 - currentParallax.current.y * maxShiftY;

      ctx.drawImage(img, x, y, drawW, drawH);
    },
    [findNearestLoaded]
  );

  // Two-tier priority image loader
  useEffect(() => {
    let isMounted = true;
    const mediaQuery = window.matchMedia('(min-width: 1025px)');

    const loadSingleFrame = (base: string, index: number): Promise<HTMLImageElement | undefined> =>
      new Promise((resolve) => {
        const padded = index.toString().padStart(3, '0');
        const img = new Image();
        img.decoding = 'async';
        img.src = `${base}${padded}${extension}`;
        img.onload = () => resolve(img);
        img.onerror = () => resolve(undefined);
      });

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
      imagesRef.current = new Array(count);
      totalFramesRef.current = count;
      lastDrawnFrame.current = -1;

      const firstImg = await loadSingleFrame(base, 0);
      if (!isMounted) return;
      if (firstImg) imagesRef.current[0] = firstImg;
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
            const img = await loadSingleFrame(base, idx);
            if (isMounted && img) {
              imagesRef.current[idx] = img;
              if (Math.abs(Math.round(currentFrame.current) - idx) <= 2) {
                drawFrame(Math.round(currentFrame.current));
              }
            }
          }
        };
        await Promise.all(Array.from({ length: concurrency }, worker));
      };

      await runPool(keyframeIndices, 6);
      if (!isMounted) return;
      await runPool(fillIndices, 8);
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

  // Subtle 3D cursor parallax listener (desktop)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetParallax.current = { x: nx, y: ny };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Redraw crisply on viewport resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (loaded) drawFrame(Math.round(currentFrame.current));
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [loaded, drawFrame]);

  // Map scroll progress to target frame
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = totalFramesRef.current;
    if (!loaded || count === 0) return;

    let maxProgress = 1;
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const H = document.documentElement.scrollHeight;
      const h = window.innerHeight;
      const footer = document.querySelector('footer');
      const F = footer ? footer.offsetHeight : 0;
      if (H - h > 0) {
        maxProgress = Math.max(0.1, 1 - F / (H - h));
      }
    }

    const normalizedProgress = maxProgress > 0 ? Math.min(1, latest / maxProgress) : latest;
    targetFrame.current = Math.min(count - 1, Math.max(0, normalizedProgress * (count - 1)));
  });

  // Smooth cinematic lerp loop + parallax + HUD telemetry broadcast
  useEffect(() => {
    if (!loaded) return;

    const renderLoop = () => {
      currentFrame.current += (targetFrame.current - currentFrame.current) * 0.085;
      const dx = targetParallax.current.x - currentParallax.current.x;
      const dy = targetParallax.current.y - currentParallax.current.y;
      const parallaxMoved = Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002;
      currentParallax.current.x += dx * 0.06;
      currentParallax.current.y += dy * 0.06;

      const frameToDraw = Math.round(currentFrame.current);
      const frameChanged = frameToDraw !== lastDrawnFrame.current;

      if (frameChanged || parallaxMoved) {
        drawFrame(frameToDraw);
      }

      if (frameChanged) {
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
    <div className={`pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
        style={{ filter: 'brightness(0.96) contrast(1.06) saturate(1.03)' }}
      />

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
