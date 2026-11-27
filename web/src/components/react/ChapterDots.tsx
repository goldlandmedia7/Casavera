import React, { useEffect, useState } from 'react';

interface Chapter {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'intro', num: '01', label: 'Intro' },
  { id: 'craft', num: '02', label: 'Craft' },
  { id: 'precision', num: '03', label: 'Precision' },
  { id: 'workflow', num: '04', label: 'Workflow' },
  { id: 'materials', num: '05', label: 'Atelier' },
  { id: 'begin', num: '06', label: 'Begin' },
];

/**
 * Architectural Scene Rail & 3D Frame Telemetry:
 * Syncs with `casavera:frame` events from FrameSequenceCanvas and provides
 * chapter scroll-spy + click/keyboard navigation.
 */
export default function ChapterDots() {
  const [active, setActive] = useState('intro');
  const [frameInfo, setFrameInfo] = useState({ frame: 1, total: 300 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    const onFrame = (e: Event) => {
      const detail = (e as CustomEvent<{ frame: number; total: number }>).detail;
      if (detail) setFrameInfo({ frame: detail.frame, total: detail.total });
    };
    window.addEventListener('casavera:frame', onFrame);

    return () => {
      observer.disconnect();
      window.removeEventListener('casavera:frame', onFrame);
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const paddedFrame = frameInfo.frame.toString().padStart(3, '0');
  const paddedTotal = frameInfo.total.toString().padStart(3, '0');

  return (
    <nav
      aria-label="Architectural scene index"
      className="fixed right-4 md:right-7 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-end gap-3.5"
    >
      <div className="text-[9px] tracking-[0.26em] uppercase text-brass/80 font-mono mb-1 tabular-nums">
        {paddedFrame} / {paddedTotal}
      </div>

      {CHAPTERS.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            onClick={() => go(c.id)}
            aria-label={`Jump to ${c.label}`}
            title={`${c.num} · ${c.label}`}
            className="group flex items-center justify-end gap-3 py-0.5 focus:outline-none"
          >
            <span
              className={`text-[10px] tracking-[0.24em] uppercase transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-brass-light font-semibold'
                  : 'opacity-0 group-hover:opacity-80 text-paper/80'
              }`}
            >
              {c.num} · {c.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? 'w-6 h-[2px] bg-brass'
                  : 'w-2.5 h-[1px] bg-paper/35 group-hover:w-4 group-hover:bg-brass/70'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
