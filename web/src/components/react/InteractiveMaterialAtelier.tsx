import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface MaterialItem {
  id: string;
  name: string;
  category: string;
  origin: string;
  tactileDescription: string;
  finish: string;
  primaryColor: string;
  image: string;
}

const MATERIALS: MaterialItem[] = [
  {
    id: 'calacatta',
    name: 'Calacatta Oro Honed',
    category: 'Bookmatched Natural Stone',
    origin: 'Carrara, Italy',
    tactileDescription:
      'Silken, low-sheen honed marble veined with champagne gold, forest mineral, and warm amber currents.',
    finish: 'Micro-bevelled Honed Matte',
    primaryColor: '#F3ECE0',
    image: '/images/hd_marble_brass.jpg',
  },
  {
    id: 'brass',
    name: 'Hand-Brushed Champagne Brass',
    category: 'Architectural Hardware',
    origin: 'Solingen, Germany',
    tactileDescription:
      'Warm, tactile metallic sheen treated with organic wax to age gracefully under Gulf ambient light.',
    finish: 'Directional Hand-Brushed',
    primaryColor: '#C6A15B',
    image: '/images/hd_retail_boutique.jpg',
  },
  {
    id: 'walnut',
    name: 'Fluted Canaletto Walnut',
    category: 'Architectural Joinery',
    origin: 'Veneto, Italy',
    tactileDescription:
      'Deep, rich chocolate and olive heartwood fluted in 12mm rhythmic concave profiles.',
    finish: 'Zero-VOC Natural Oil',
    primaryColor: '#2B1E16',
    image: '/images/hd_joinery_atelier.jpg',
  },
  {
    id: 'forest-velvet',
    name: 'Forest Silk Velvet',
    category: 'Haute Upholstery',
    origin: 'Como, Italy',
    tactileDescription:
      'Heavy-drape botanical silk velvet in Deep Forest Green with deep optical depth under warm cove lighting.',
    finish: 'Double-Woven Silk Pile',
    primaryColor: '#173F32',
    image: '/images/hd_dining_penthouse.jpg',
  },
];

export default function InteractiveMaterialAtelier() {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);
  const activeMaterial = MATERIALS.find((m) => m.id === selectedId) || MATERIALS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brass/25 pb-8 mb-10 sm:mb-14">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-brass" />
            <span className="eyebrow text-brass-light tracking-[0.26em]">
              Sensory Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display text-paper leading-[1.06]">
            The Material Atelier.
          </h2>
        </div>
        <p className="max-w-md text-paper/75 text-sm sm:text-base font-light leading-relaxed">
          Select an architectural specimen to inspect provenance, tactile finish, and light response.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Swatch Selector Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {MATERIALS.map((mat) => {
            const isSelected = mat.id === selectedId;
            return (
              <button
                key={mat.id}
                onClick={() => setSelectedId(mat.id)}
                className={`w-full text-left p-4 sm:p-5 border transition-all duration-300 flex items-center justify-between gap-4 ${
                  isSelected
                    ? 'bg-ink-soft border-brass text-paper'
                    : 'bg-ink/75 border-brass/20 hover:border-brass/50 text-paper/70 hover:text-paper'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-9 h-9 sm:w-10 sm:h-10 border border-brass/50 flex-none"
                    style={{ backgroundColor: mat.primaryColor }}
                  />
                  <div>
                    <h3 className="font-display text-sm sm:text-base md:text-lg text-paper font-normal leading-snug">
                      {mat.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-paper/55 uppercase tracking-[0.18em] mt-0.5">
                      {mat.category}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[10px] sm:text-xs tracking-[0.2em] uppercase flex-none ${
                    isSelected ? 'text-brass-light font-semibold' : 'text-paper/40'
                  }`}
                >
                  {mat.origin.split(',')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Specimen Dossier Card */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMaterial.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="editorial-plate h-full p-6 sm:p-8 md:p-10 flex flex-col justify-between"
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-brass" />
              <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-brass" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-brass" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-brass" />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
                  <div>
                    <p className="text-[10px] sm:text-xs text-brass-light font-semibold uppercase tracking-[0.25em] mb-1.5">
                      Specimen Archive
                    </p>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-paper">
                      {activeMaterial.name}
                    </h3>
                  </div>
                  <span className="self-start text-[10px] sm:text-xs px-3 py-1 border border-brass/45 bg-ink-soft text-brass-light uppercase tracking-[0.2em]">
                    {activeMaterial.origin}
                  </span>
                </div>

                {/* Live HD Specimen Preview */}
                <div className="relative overflow-hidden border border-brass/30 mb-6 bg-[#0E2920]">
                  <img
                    src={activeMaterial.image}
                    alt={activeMaterial.name}
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                </div>

                <p className="text-paper/85 text-sm sm:text-base leading-relaxed font-light mb-6">
                  "{activeMaterial.tactileDescription}"
                </p>
              </div>

              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brass/20 pt-5 text-xs sm:text-sm">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brass-light/80 mb-1">
                      Finish & Texture
                    </p>
                    <p className="text-paper font-medium">{activeMaterial.finish}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brass-light/80 mb-1">
                      Curation Discipline
                    </p>
                    <p className="text-paper font-medium">{activeMaterial.category}</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-brass/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-paper/55">
                    Sample available in Dubai Studio
                  </span>
                  <a
                    href="/services/bespoke-furniture"
                    className="text-xs font-bold text-brass-light hover:text-paper tracking-[0.2em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Request Material Kit</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
