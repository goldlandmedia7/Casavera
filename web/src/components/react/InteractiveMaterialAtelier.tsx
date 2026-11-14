import React, { useState } from 'react';
import { motion } from 'motion/react';

interface MaterialItem {
  id: string;
  name: string;
  category: string;
  origin: string;
  tactileDescription: string;
  finish: string;
  primaryColor: string;
  accentColor: string;
  image: string;
}

const MATERIALS: MaterialItem[] = [
  {
    id: 'calacatta',
    name: 'Calacatta Oro Honed',
    category: 'Bookmatched Natural Stone',
    origin: 'Carrara, Italy',
    tactileDescription: 'Silken, low-sheen honed marble veined with gold, charcoal, and warm amber currents.',
    finish: 'Micro-bevelled Honed Matte',
    primaryColor: '#F5EFE6',
    accentColor: '#D4AF37',
    image: '/images/assets/08_home_decor_lifestyle_store.jpg',
  },
  {
    id: 'brass',
    name: 'Hand-Brushed Champagne Brass',
    category: 'Architectural Hardware',
    origin: 'Solingen, Germany',
    tactileDescription: 'Warm, tactile metallic sheen treated with organic wax to age gracefully under Gulf ambient light.',
    finish: 'Directional Hand-Brushed',
    primaryColor: '#D4AF37',
    accentColor: '#064E3B',
    image: '/images/assets/06_restaurant.jpg',
  },
  {
    id: 'walnut',
    name: 'Fluted Canaletto Walnut',
    category: 'Architectural Joinery',
    origin: 'Veneto, Italy',
    tactileDescription: 'Deep, rich chocolate and olive heartwood fluted in 12mm rhythmic concave profiles.',
    finish: 'Zero-VOC Natural Oil',
    primaryColor: '#2B1E16',
    accentColor: '#D4AF37',
    image: '/images/assets/01_flower_shop.jpg',
  },
  {
    id: 'emerald-velvet',
    name: 'Verde Imperial Silk Velvet',
    category: 'Haute Upholstery',
    origin: 'Como, Italy',
    tactileDescription: 'Heavy-drape botanical silk velvet with deep optical depth, reflecting golden ambient cove lighting.',
    finish: 'Double-Woven Silk Pile',
    primaryColor: '#064E3B',
    accentColor: '#D4AF37',
    image: '/images/assets/04_cafe_coffee_shop.jpg',
  },
];

export default function InteractiveMaterialAtelier() {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);
  const activeMaterial = MATERIALS.find((m) => m.id === selectedId) || MATERIALS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brass/40 bg-[#064E3B]/40 text-brass-light text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-brass"></span>
            Sensory Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display text-paper leading-tight">
            The Material Atelier.
          </h2>
        </div>
        <p className="max-w-md text-paper/70 text-sm sm:text-base md:text-lg font-light leading-relaxed">
          Hover or tap any architectural swatch to inspect origin, tactile finish, and light response.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        {/* Interactive Swatch Selection Column */}
        <div className="lg:col-span-5 space-y-3 sm:space-y-4">
          {MATERIALS.map((mat) => {
            const isSelected = mat.id === selectedId;
            return (
              <motion.button
                key={mat.id}
                onClick={() => setSelectedId(mat.id)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className={`w-full text-left p-3.5 sm:p-5 rounded-md border transition-all duration-300 flex items-center justify-between gap-3 sm:gap-4 ${
                  isSelected
                    ? 'bg-[#064E3B]/70 border-brass shadow-[0_8px_30px_rgba(212,175,55,0.15)] text-paper'
                    : 'bg-[#041F18]/50 border-paper/10 hover:border-brass/40 text-paper/70 hover:text-paper'
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Visual Color Pill */}
                  <span
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-brass/40 flex-none shadow-inner"
                    style={{ backgroundColor: mat.primaryColor }}
                  />
                  <div>
                    <h3 className="font-display text-sm sm:text-base md:text-lg text-paper font-medium leading-snug">
                      {mat.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-paper/50 uppercase tracking-widest mt-0.5">
                      {mat.category}
                    </p>
                  </div>
                </div>
                <span className={`text-[10px] sm:text-xs font-bold tracking-widest flex-none ${isSelected ? 'text-brass-light' : 'text-paper/40'}`}>
                  {mat.origin.split(',')[0]}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* 3D Spec Sheet Display Card */}
        <div className="lg:col-span-7">
          <motion.div
            key={activeMaterial.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="rounded-lg border border-brass/35 bg-gradient-to-br from-[#064E3B]/40 via-[#041F18]/85 to-[#021C15]/95 backdrop-blur-2xl p-6 sm:p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6 sm:mb-8">
              <div>
                <p className="text-[10px] sm:text-xs text-brass-light font-semibold uppercase tracking-[0.25em] mb-1.5">
                  Specimen Archive
                </p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-paper">
                  {activeMaterial.name}
                </h3>
              </div>
              <span className="self-start text-[10px] sm:text-xs px-3 py-1 rounded-full border border-brass/40 bg-brass/10 text-brass-light uppercase tracking-wider font-semibold">
                {activeMaterial.origin}
              </span>
            </div>

            <p className="text-paper/85 text-sm sm:text-base md:text-lg leading-relaxed font-light mb-6 sm:mb-8">
              "{activeMaterial.tactileDescription}"
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 border-t border-paper/10 pt-5 sm:pt-6 text-xs sm:text-sm">
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-brass-light/80 mb-1">Finish & Texture</p>
                <p className="text-paper font-medium">{activeMaterial.finish}</p>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-brass-light/80 mb-1">Curation Discipline</p>
                <p className="text-paper font-medium">{activeMaterial.category}</p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-paper/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-paper/50">
                Sample available in DIFC Studio
              </span>
              <a
                href="/services/bespoke-furniture"
                className="text-xs font-bold text-brass-light hover:underline tracking-widest uppercase flex items-center gap-2"
              >
                <span>Request Material Kit</span>
                <span>→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
