import React, { useEffect, useRef, useState } from 'react';

/**
 * Interactive 3D Walkthrough HUD:
 * - Draggable & clickable Champagne Gold timeline scrubber
 * - Delta-time normalized Auto-Tour glide (zero layout thrashing, disables smooth-scroll conflict)
 * - Live architectural frame & depth percentage telemetry
 */
export default function WalkthroughHUD() {
  const [frame, setFrame] = useState(1);
  const [total, setTotal] = useState(300);
  const [progress, setProgress] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onFrame = (e: Event) => {
      const d = (e as CustomEvent<{ frame: number; total: number; progress: number }>).detail;
      if (d) {
        setFrame(d.frame);
        setTotal(d.total);
        setProgress(d.progress);
      }
    };
    window.addEventListener('casavera:frame', onFrame);
    return () => window.removeEventListener('casavera:frame', onFrame);
  }, []);

  // Delta-time smooth Auto-Tour glide without `scroll-behavior: smooth` interference
  useEffect(() => {
    if (!autoTour) return;
    let rafId: number;
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    const footer = document.querySelector('footer');
    let maxScroll = Math.max(
      0,
      htmlEl.scrollHeight - window.innerHeight - (footer ? footer.offsetHeight : 0)
    );
    let scrollPos = window.scrollY;
    let prevTime = performance.now();

    const updateBounds = () => {
      maxScroll = Math.max(
        0,
        htmlEl.scrollHeight - window.innerHeight - (footer ? footer.offsetHeight : 0)
      );
    };
    const stopTour = () => setAutoTour(false);

    window.addEventListener('resize', updateBounds, { passive: true });
    window.addEventListener('wheel', stopTour, { passive: true, once: true });
    window.addEventListener('touchstart', stopTour, { passive: true, once: true });

    const speedPxPerSec = 175;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      scrollPos += speedPxPerSec * dt;
      if (scrollPos >= maxScroll) {
        window.scrollTo(0, maxScroll);
        setAutoTour(false);
        return;
      }
      window.scrollTo(0, scrollPos);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      htmlEl.style.scrollBehavior = prevBehavior;
      window.removeEventListener('resize', updateBounds);
      window.removeEventListener('wheel', stopTour);
      window.removeEventListener('touchstart', stopTour);
    };
  }, [autoTour]);

  const scrubToClientX = (clientX: number) => {
    const bar = barRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const footer = document.querySelector('footer');
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight -
        window.innerHeight -
        (footer ? footer.offsetHeight : 0)
    );
    const htmlEl = document.documentElement;
    const prev = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    window.scrollTo(0, ratio * maxScroll);
    htmlEl.style.scrollBehavior = prev;
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingRef.current) scrubToClientX(e.clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const pct = Math.round(progress * 100);
  const fStr = frame.toString().padStart(3, '0');
  const tStr = total.toString().padStart(3, '0');

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-4 px-5 py-2.5 glass-warm shadow-2xl text-paper"
      aria-label="3D Walkthrough Controls"
    >
      <button
        type="button"
        onClick={() => setAutoTour((v) => !v)}
        className="flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase font-semibold text-brass-light hover:text-paper transition-colors pr-3 border-r border-brass/25"
        aria-pressed={autoTour}
      >
        <span className="inline-block w-3 text-center">{autoTour ? '❚❚' : '▶'}</span>
        <span>{autoTour ? 'Pause' : 'Auto Tour'}</span>
      </button>

      {/* Interactive Scrubber */}
      <div
        ref={barRef}
        role="slider"
        tabIndex={0}
        aria-label="Scrub 3D walkthrough"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        onPointerDown={(e) => {
          setAutoTour(false);
          draggingRef.current = true;
          scrubToClientX(e.clientX);
        }}
        className="relative w-52 lg:w-72 h-5 flex items-center cursor-ew-resize select-none group"
      >
        <div className="w-full h-[2px] bg-paper/20 relative">
          <div
            className="h-full bg-brass transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
          {[0, 18, 38, 58, 78, 96].map((mark) => (
            <span
              key={mark}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 w-[1px] h-2 bg-brass/45"
              style={{ left: `${mark}%` }}
            />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-brass border border-[#0E2920] shadow transition-transform group-hover:scale-125"
          style={{ left: `${pct}%` }}
        />
      </div>

      <div className="text-[10px] font-mono tracking-[0.18em] text-brass-light/90 pl-3 border-l border-brass/25 tabular-nums whitespace-nowrap">
        {fStr}/{tStr} · {pct}%
      </div>
    </div>
  );
}
