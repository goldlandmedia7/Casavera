import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent, useSpring } from 'framer-motion';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll();
  const targetFrame = useRef(0);
  const currentFrame = useRef(0);
  const lastDrawnFrame = useRef(-1);
  const rafRef = useRef<number>();

  // Preload images based on screen size
  useEffect(() => {
    let isMounted = true;
    const mediaQuery = window.matchMedia("(min-width: 1025px)");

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
        // Increment for the next visit
        sessionStorage.setItem('desktopAnimVisitCount', (visitCount + 1).toString());
      } else if (!isDesktop && mobileUrlBases && mobileUrlBases.length > 0) {
        const visitCount = parseInt(sessionStorage.getItem('mobileAnimVisitCount') || '0', 10);
        const nextIndex = visitCount % mobileUrlBases.length;
        base = mobileUrlBases[nextIndex];
        if (mobileFrameCounts && mobileFrameCounts[nextIndex]) {
          count = mobileFrameCounts[nextIndex];
        }
        // Increment for the next visit
        sessionStorage.setItem('mobileAnimVisitCount', (visitCount + 1).toString());
      }

      setLoaded(false); // Reset loaded state when switching resolutions

      const loadedImages: HTMLImageElement[] = new Array(count);
      
      // Load the very first frame to instantly unlock the UI
      const firstImg = new Image();
      firstImg.src = `${base}000${extension}`;
      await new Promise((resolve) => {
        firstImg.onload = resolve;
        firstImg.onerror = resolve;
      });
      
      if (!isMounted) return;
      
      loadedImages[0] = firstImg;
      setImages(loadedImages);
      setLoaded(true); // Remove the loading screen instantly!

      // Load the remaining frames asynchronously in the background
      for (let i = 1; i < count; i++) {
        if (!isMounted) break;
        const paddedIndex = i.toString().padStart(3, '0');
        const img = new Image();
        img.src = `${base}${paddedIndex}${extension}`;
        img.onload = () => {
          loadedImages[i] = img;
        };
      }
    };

    const handleResize = (e: MediaQueryListEvent | MediaQueryList) => {
      if (!isMounted) return;
      loadImages(e.matches);
    };

    // Initial load
    handleResize(mediaQuery);

    // Listen for changes
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      isMounted = false;
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [desktopFrameCount, desktopFrameCounts, mobileFrameCount, desktopUrlBases, mobileUrlBase, mobileUrlBases, mobileFrameCounts, extension]);

  // Draw frame on canvas
  const drawFrame = (frameIndex: number) => {
    if (!canvasRef.current || !images[frameIndex] || !loaded) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Crisp High-DPI rendering (supports up to 2.5x for Retina and 4K displays)
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2.5) : 1;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const img = images[frameIndex];
    if (!img || !img.width || !img.height) return;
    
    // Draw image covering the canvas at full hardware pixel density
    const scale = Math.max(targetW / img.width, targetH / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const x = (targetW - drawW) / 2;
    const y = (targetH - drawH) / 2;
    
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, x, y, drawW, drawH);
  };

  // Set target frame on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!loaded || images.length === 0) return;
    
    // Calculate max progress to finish animation before footer overlaps
    let maxProgress = 1;
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const H = document.documentElement.scrollHeight;
      const h = window.innerHeight;
      const footer = document.querySelector('footer');
      const F = footer ? footer.offsetHeight : 0;
      if (H - h > 0) {
        maxProgress = Math.max(0.1, 1 - (F / (H - h)));
      }
    }
    
    const normalizedProgress = maxProgress > 0 ? Math.min(1, latest / maxProgress) : latest;
    
    targetFrame.current = Math.min(
      images.length - 1,
      Math.max(0, normalizedProgress * images.length)
    );
  });

  // Smooth lerp loop
  useEffect(() => {
    if (!loaded) return;
    
    const renderLoop = () => {
      // Lerp (Linear Interpolation) with a factor of 0.07 for a smooth, cinematic delay
      currentFrame.current += (targetFrame.current - currentFrame.current) * 0.07;
      
      const frameToDraw = Math.round(currentFrame.current);
      
      // Only paint if the frame actually changed
      if (frameToDraw !== lastDrawnFrame.current) {
        drawFrame(frameToDraw);
        lastDrawnFrame.current = frameToDraw;
      }
      
      rafRef.current = requestAnimationFrame(renderLoop);
    };
    
    rafRef.current = requestAnimationFrame(renderLoop);
    
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, images]);

  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    setIsLightMode(document.documentElement.getAttribute('data-theme') === 'light');
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === 'data-theme') {
          setIsLightMode(document.documentElement.getAttribute('data-theme') === 'light');
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`pointer-events-none ${className}`}>
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
        style={{ filter: 'brightness(1.05) contrast(1.05) saturate(1.05)' }}
      />
      
      {/* CSS-based gradient overlay for better rendering performance */}
      <div 
        className="absolute inset-0"
        style={{
          background: isLightMode 
            ? 'linear-gradient(to bottom, rgba(251, 248, 242, 0.2), rgba(251, 248, 242, 0.4))'
            : 'linear-gradient(to bottom, rgba(28, 26, 23, 0.2), rgba(28, 26, 23, 0.5))',
          transition: 'background 0.3s ease'
        }}
      />

      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink z-10">
          <span className="text-paper opacity-50 text-sm tracking-widest uppercase">Loading Experience...</span>
        </div>
      )}
    </div>
  );
}
