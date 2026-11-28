'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface MaterialItem {
  id: string;
  code: string;
  name: string;
  origin: string;
  finish: string;
  role: string;
  description: string;
  swatchStyle: React.CSSProperties;
  accentHex: string;
}

const MATERIALS: MaterialItem[] = [
  {
    id: 'calacatta',
    code: 'MAT · 01',
    name: 'Calacatta Oro Marble',
    origin: 'Carrara, Italy',
    finish: 'Honed & bookmatched',
    role: 'Feature walls, plinths, fireplace monoliths & thresholds',
    description:
      'Warm ivory ground crossed by organic champagne-gold and dove-grey veining. Honed rather than high-gloss so Dubai daylight settles softly without glare.',
    swatchStyle: {
      background:
        'radial-gradient(circle at 28% 24%, rgba(198,161,91,0.34) 0%, transparent 45%), linear-gradient(125deg, #F7F4EC 0%, #EAE2D3 38%, #D9C398 52%, #F3EFE6 68%, #DFD6C7 100%)',
    },
    accentHex: '#C6A15B',
  },
  {
    id: 'brass',
    code: 'MAT · 02',
    name: 'Champagne Brass',
    origin: 'Architectural PVD & Solid',
    finish: 'Hand-brushed satin',
    role: 'Inlays, joinery shadow reveals, hardware & luminaires',
    description:
      'Muted warm champagne tone — never mirror-chrome or yellow gold. Catches grazing light along fluted timber edges and architectural reveals.',
    swatchStyle: {
      background:
        'linear-gradient(135deg, #8F723B 0%, #C6A15B 35%, #E6CF9B 55%, #B08D4A 78%, #6E5629 100%)',
    },
    accentHex: '#E2C891',
  },
  {
    id: 'walnut',
    code: 'MAT · 03',
    name: 'Canaletto Walnut',
    origin: 'Kiln-dried European veneer',
    finish: 'Open-pore matte oil',
    role: 'Full-height fluted panelling, concealed doors & cabinetry',
    description:
      'Straight-grained architectural timber with deep chocolate warmth. Milled in vertical flutes to absorb acoustics and frame stone monoliths.',
    swatchStyle: {
      background:
        'repeating-linear-gradient(90deg, #3D2B1F 0px, #4A3527 6px, #2E2017 7px, #422F22 14px)',
    },
    accentHex: '#8C6849',
  },
  {
    id: 'velvet',
    code: 'MAT · 04',
    name: 'Verde Imperial Velvet',
    origin: 'Woven cotton-silk pile',
    finish: 'Matte architectural upholstery',
    role: 'Accent armchairs, majlis cushions & acoustic drapery',
    description:
      'Casavera’s signature deep forest green — anchoring warm ivory stone and brushed brass with quiet botanical depth.',
    swatchStyle: {
      background:
        'radial-gradient(circle at 30% 30%, #245B49 0%, #173F32 55%, #0E2920 100%)',
    },
    accentHex: '#173F32',
  },
];

export default function MaterialShowcase({ className = '' }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>(MATERIALS[0].id);
  const active = MATERIALS.find((m) => m.id === activeId) || MATERIALS[0];

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch ${className}`}>
      {/* Left: Selector List */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3">
        {MATERIALS.map((mat) => {
          const isSelected = mat.id === active.id;
          return (
            <button
              key={mat.id}
              type="button"
              onClick={() => setActiveId(mat.id)}
              className={`text-left p-5 border transition-all duration-300 flex items-center gap-4 ${
                isSelected
                  ? 'border-brass bg-emerald-primary text-canvas-ivory shadow-lg'
                  : 'border-ink/15 bg-paper-soft text-ink hover:border-brass/60'
              }`}
            >
              <span
                className="w-12 h-12 shrink-0 border border-brass/40 shadow-inner"
                style={mat.swatchStyle}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[10px] tracking-[0.26em] uppercase mb-1 ${
                    isSelected ? 'text-brass-light' : 'text-brass-deep'
                  }`}
                >
                  {mat.code}
                </p>
                <h3 className="font-display text-xl leading-tight">{mat.name}</h3>
                <p className={`text-xs mt-0.5 truncate ${isSelected ? 'text-canvas-ivory/70' : 'text-ink/60'}`}>
                  {mat.finish}
                </p>
              </div>
              <span
                className={`text-xs tracking-widest transition-transform duration-300 ${
                  isSelected ? 'text-brass-light translate-x-0.5' : 'text-ink/35'
                }`}
                aria-hidden="true"
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Specimen Dossier */}
      <div className="lg:col-span-7 border border-brass/30 bg-[#0E2920] text-[#F7F4EC] p-7 md:p-10 flex flex-col justify-between relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="flex flex-col h-full justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#C6A15B]/25 pb-5 mb-6">
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase text-[#E2C891] mb-1">
                    {active.code} · Material Specification
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl text-[#F7F4EC]">
                    {active.name}
                  </h3>
                </div>
                <span
                  className="w-16 h-16 md:w-20 md:h-20 border border-[#C6A15B]/50 shrink-0 shadow-md"
                  style={active.swatchStyle}
                  aria-hidden="true"
                />
              </div>

              <p className="text-[#F7F4EC]/85 text-base md:text-lg font-light leading-relaxed mb-8">
                {active.description}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#C6A15B]/25 pt-6 text-sm">
              <div>
                <dt className="text-[10px] tracking-[0.24em] uppercase text-[#C6A15B] mb-1">
                  Provenance
                </dt>
                <dd className="text-[#F7F4EC]/90">{active.origin}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] uppercase text-[#C6A15B] mb-1">
                  Surface Finish
                </dt>
                <dd className="text-[#F7F4EC]/90">{active.finish}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] uppercase text-[#C6A15B] mb-1">
                  Architectural Role
                </dt>
                <dd className="text-[#F7F4EC]/90">{active.role}</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
