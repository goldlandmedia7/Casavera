import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Hotspot {
  id: string;
  label: string;
  code: string;
  spec: string;
  detail: string;
  href: string;
  minProgress: number;
  maxProgress: number;
  x: string;
  y: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'calacatta-vein',
    label: 'Bookmatched Calacatta Oro',
    code: 'MAT · 01',
    spec: '20mm Honed Carrara Slab',
    detail: 'Continuously vein-matched across architectural thresholds with 1.5mm champagne brass shadow gaps.',
    href: '/services/interior-architecture',
    minProgress: 0.16,
    maxProgress: 0.38,
    x: '52%',
    y: '36%',
  },
  {
    id: 'brass-cove',
    label: 'Concealed Brass Lighting Cove',
    code: 'LUM · 02',
    spec: '2700K Warm Architectural Wash',
    detail: 'Recessed linear illumination calibrated to render warm champagne gold highlights without glare.',
    href: '/services/lighting-design',
    minProgress: 0.28,
    maxProgress: 0.54,
    x: '50%',
    y: '22%',
  },
  {
    id: 'bim-joinery',
    label: '3D BIM Millwork Reveal',
    code: 'ENG · 03',
    spec: '0mm Tolerance Joinery',
    detail: 'Every fluted walnut panel and concealed door pivot is laser-coordinated prior to site fabrication.',
    href: '/services/fit-out',
    minProgress: 0.60,
    maxProgress: 0.84,
    x: '24%',
    y: '42%',
  },
];

/**
 * Interactive 3D Spatial Hotspots:
 * Architectural reticle pins that appear during specific 3D frame ranges,
 * letting visitors inspect materials and engineering details directly on the 3D scene.
 */
export default function SpatialHotspots() {
  const [progress, setProgress] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const onFrame = (e: Event) => {
      const d = (e as CustomEvent<{ progress: number }>).detail;
      if (d) setProgress(d.progress);
    };
    window.addEventListener('casavera:frame', onFrame);
    return () => window.removeEventListener('casavera:frame', onFrame);
  }, []);

  const visible = HOTSPOTS.filter(
    (h) => progress >= h.minProgress && progress <= h.maxProgress
  );

  return (
    <div className="fixed inset-0 z-30 pointer-events-none hidden lg:block" aria-label="Interactive 3D architectural callouts">
      <AnimatePresence>
        {visible.map((spot) => {
          const isOpen = openId === spot.id;
          return (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35 }}
              style={{ left: spot.x, top: spot.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : spot.id)}
                aria-expanded={isOpen}
                className="group flex items-center gap-2.5 focus:outline-none"
              >
                {/* Architectural Diamond Reticle */}
                <span className="relative flex items-center justify-center w-8 h-8">
                  <span className="absolute inset-0 rotate-45 border border-brass/70 bg-ink/90 transition-transform duration-300 group-hover:scale-110 group-hover:border-brass" />
                  <span className="relative text-brass-light text-xs font-mono leading-none">
                    {isOpen ? '−' : '+'}
                  </span>
                </span>
                <span className="px-2.5 py-1 bg-ink/90 border border-brass/40 text-[10px] tracking-[0.2em] uppercase text-brass-light backdrop-blur-md">
                  {spot.code} · {spot.label}
                </span>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-2.5 w-72 editorial-plate p-4 text-left"
                  >
                    <p className="text-[9px] tracking-[0.24em] uppercase text-brass-light mb-1">
                      {spot.spec}
                    </p>
                    <p className="text-xs text-paper/85 leading-relaxed mb-3">
                      {spot.detail}
                    </p>
                    <a
                      href={spot.href}
                      className="text-[10px] font-bold tracking-[0.2em] uppercase text-brass-light hover:text-paper transition-colors"
                    >
                      Inspect Discipline →
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
