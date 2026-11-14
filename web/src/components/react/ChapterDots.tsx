import React, { useEffect, useState } from 'react';

interface Chapter {
  id: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'intro', label: 'Intro' },
  { id: 'craft', label: 'Craft' },
  { id: 'precision', label: 'Precision' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'materials', label: 'Atelier' },
  { id: 'begin', label: 'Begin' },
];

/**
 * Fixed side dots: scroll-spy via IntersectionObserver + click-to-scroll.
 * Minimal, unobtrusive, matches brass/paper theme.
 */
export default function ChapterDots() {
  const [active, setActive] = useState('intro');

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
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Page chapters"
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-3"
    >
      {CHAPTERS.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            onClick={() => go(c.id)}
            aria-label={`Go to ${c.label}`}
            title={c.label}
            className="group flex items-center justify-end gap-2"
          >
            <span
              className={`text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                isActive ? 'opacity-80 text-brass-light' : 'opacity-0 group-hover:opacity-60 text-paper'
              }`}
            >
              {c.label}
            </span>
            <span
              className={`block rounded-full border transition-all duration-300 ${
                isActive
                  ? 'w-2.5 h-2.5 bg-brass border-brass scale-110'
                  : 'w-2 h-2 border-paper/40 group-hover:border-paper group-hover:scale-110'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
