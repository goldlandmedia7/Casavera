'use client';
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface LayerSpec {
  id: string;
  index: string;
  title: string;
  spec: string;
  detail: string;
  baseY: number;
  explodedY: number;
  accent: string;
  surfaceStyle: React.CSSProperties;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'ceiling',
    index: 'L · 03',
    title: 'Ceiling Structures & Lighting',
    spec: 'Coffered gypsum, concealed linear coves & brass ring luminaires',
    detail: 'Acoustic plenum, HVAC slot diffusers and 2700K architectural dimming.',
    baseY: 0,
    explodedY: -125,
    accent: '#E2C891',
    surfaceStyle: {
      background:
        'linear-gradient(135deg, rgba(247,244,236,0.92) 0%, rgba(226,200,145,0.28) 100%)',
    },
  },
  {
    id: 'walls',
    index: 'L · 02',
    title: 'Wall Panels & Architectural Joinery',
    spec: 'Fluted Canaletto walnut, bookmatched Calacatta Oro & brass inlays',
    detail: 'Full-height concealed doors, shadow-gap skirtings and precision tolerances.',
    baseY: 0,
    explodedY: -40,
    accent: '#C6A15B',
    surfaceStyle: {
      background:
        'repeating-linear-gradient(90deg, rgba(61,43,31,0.9) 0px, rgba(74,53,39,0.9) 8px, rgba(198,161,91,0.45) 9px, rgba(46,32,23,0.9) 16px)',
    },
  },
  {
    id: 'furniture',
    index: 'L · 04',
    title: 'Furniture & Bespoke Elements',
    spec: 'Custom linen sectional, Verde Imperial velvet armchairs & stone plinths',
    detail: 'Proportionally scaled to circulation paths and natural daylight angles.',
    baseY: 0,
    explodedY: 45,
    accent: '#173F32',
    surfaceStyle: {
      background:
        'linear-gradient(135deg, rgba(23,63,50,0.95) 0%, rgba(31,81,65,0.9) 60%, rgba(198,161,91,0.35) 100%)',
    },
  },
  {
    id: 'flooring',
    index: 'L · 01',
    title: 'Flooring & Stone Surfaces',
    spec: 'Honed Calacatta Oro slabs with brushed champagne-brass thresholds',
    detail: 'Laser-levelled screed, acoustic underlay and bookmatched vein continuity.',
    baseY: 0,
    explodedY: 130,
    accent: '#D9C398',
    surfaceStyle: {
      background:
        'linear-gradient(125deg, #F7F4EC 0%, #E7DFCF 42%, #D4BC8B 54%, #F4EFE5 72%, #DDD3C2 100%)',
    },
  },
];

const BRAND_STAGES = [
  {
    n: '01',
    title: 'Architectural Vision',
    text: 'Spatial proportion, natural daylight, and structural intent resolved before finishes are chosen.',
  },
  {
    n: '02',
    title: 'Sensory Curation',
    text: 'Calacatta Oro, Canaletto walnut, champagne brass, and Verde Imperial velvet sampled in real light.',
  },
  {
    n: '03',
    title: 'Execution Under One Roof',
    text: 'Joinery, MEP coordination, lighting, and stone installation supervised by the same studio that drew it.',
  },
  {
    n: '04',
    title: 'Discreet Completion',
    text: 'Snagged, styled, and handed over with full documentation — built to endure daily living.',
  },
];

export default function ExplodedArchitecture() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [phaseLabel, setPhaseLabel] = useState('Exploded Layer Separation');
  const [viewMode, setViewMode] = useState<'interactive' | 'storyboard'>('interactive');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // 0 -> 0.45: separate layers | 0.45 -> 0.85: reassemble into completed space
  const separation = useTransform(scrollYProgress, [0.1, 0.45, 0.78], [0, 1, 0]);
  const assembledOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v < 0.35) setPhaseLabel('01 · Layer Separation');
    else if (v < 0.6) setPhaseLabel('02 · Precision Coordination');
    else setPhaseLabel('03 · Reassembled Interior');
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Exploded 3D Architectural Process"
      className="bg-[#0E2920] text-[#F7F4EC] py-20 md:py-28 px-5 md:px-10 border-y border-[#C6A15B]/25 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#E2C891] mb-3">
              Architectural Anatomy · Exploded Study
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.06] max-w-2xl">
              Every layer engineered to lock into place.
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`px-4 py-2 text-[11px] tracking-[0.18em] uppercase border transition-colors ${
                viewMode === 'interactive'
                  ? 'bg-[#C6A15B] text-[#0E2920] border-[#C6A15B] font-bold'
                  : 'border-[#C6A15B]/35 text-[#F7F4EC]/75 hover:border-[#C6A15B]'
              }`}
            >
              Interactive Layers
            </button>
            <button
              type="button"
              onClick={() => setViewMode('storyboard')}
              className={`px-4 py-2 text-[11px] tracking-[0.18em] uppercase border transition-colors ${
                viewMode === 'storyboard'
                  ? 'bg-[#C6A15B] text-[#0E2920] border-[#C6A15B] font-bold'
                  : 'border-[#C6A15B]/35 text-[#F7F4EC]/75 hover:border-[#C6A15B]'
              }`}
            >
              Storyboard Plates
            </button>
          </div>
        </div>

        {viewMode === 'interactive' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            {/* Left: Scroll-Driven Isometric Exploded Stack */}
            <div className="lg:col-span-7 relative min-h-[460px] md:min-h-[540px] border border-[#C6A15B]/25 bg-[#123328]/55 p-6 md:p-10 flex items-center justify-center overflow-hidden">
              {/* Architectural guide lines */}
              <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(198,161,91,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,161,91,0.22) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Live Phase Badge */}
              <div className="absolute top-4 left-5 z-20 flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C6A15B]" />
                <span className="text-[10px] tracking-[0.26em] uppercase text-[#E2C891] font-mono">
                  {phaseLabel}
                </span>
              </div>

              {/* 3D Perspective Stack */}
              <div
                className="relative w-full max-w-md h-80 flex items-center justify-center"
                style={{ perspective: '1200px' }}
              >
                {/* Vertical champagne-gold alignment axis */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-[#C6A15B]/50 pointer-events-none"
                  aria-hidden="true"
                />

                {LAYERS.map((layer) => {
                  const y = useTransform(separation, [0, 1], [layer.baseY, layer.explodedY]);
                  return (
                    <motion.div
                      key={layer.id}
                      style={{
                        y,
                        rotateX: 52,
                        rotateZ: -18,
                      }}
                      className="absolute w-64 sm:w-72 h-40 border border-[#C6A15B]/60 shadow-2xl flex flex-col justify-between p-4"
                    >
                      <div
                        className="absolute inset-0 opacity-95"
                        style={layer.surfaceStyle}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-[0.2em] px-2 py-0.5 bg-[#0E2920]/85 text-[#E2C891]">
                          {layer.index}
                        </span>
                        <span className="text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 bg-[#0E2920]/85 text-[#F7F4EC]">
                          {layer.title.split(' ')[0]}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Reassembled Completed Space Thumbnail Reveal */}
                <motion.div
                  style={{ opacity: assembledOpacity }}
                  className="absolute inset-x-4 bottom-2 z-20 border border-[#C6A15B]/60 bg-[#0E2920]/90 p-2 shadow-2xl pointer-events-none"
                >
                  <img
                    src="/casavera/room-build/frames/frame-025.webp"
                    alt="Reassembled Casavera luxury interior"
                    className="w-full h-24 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#E2C891] text-center mt-1.5">
                    Reassembled · Completed Residence
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right: Layer Breakdown Callouts */}
            <div className="lg:col-span-5 space-y-4">
              {LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="border border-[#C6A15B]/25 bg-[#123328]/45 p-5 hover:border-[#C6A15B]/65 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[11px] font-mono tracking-[0.22em] text-[#C6A15B]">
                      {layer.index}
                    </span>
                    <h3 className="font-display text-xl text-[#F7F4EC]">{layer.title}</h3>
                  </div>
                  <p className="text-xs text-[#E2C891]/90 mb-1.5">{layer.spec}</p>
                  <p className="text-xs text-[#F7F4EC]/70 leading-relaxed">{layer.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Storyboard Reference Plates (frames 13 & 14) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <figure className="border border-[#C6A15B]/35 bg-[#123328]/50 p-4">
              <img
                src="/casavera/storyboard-exploded/frames/frame-013.webp"
                alt="Exploded View: Ceiling and Lighting, Wall Panels and Joinery, Furniture and Decor, Flooring and Finishes"
                className="w-full h-auto aspect-video object-cover"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-xs tracking-[0.18em] uppercase text-[#E2C891] mt-3">
                Plate 13 · Exploded Architectural Layers
              </figcaption>
            </figure>
            <figure className="border border-[#C6A15B]/35 bg-[#123328]/50 p-4">
              <img
                src="/casavera/storyboard-exploded/frames/frame-014.webp"
                alt="Reassembly and precision alignment of all interior architectural layers"
                className="w-full h-auto aspect-video object-cover"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-xs tracking-[0.18em] uppercase text-[#E2C891] mt-3">
                Plate 14 · Precision Reassembly & Alignment
              </figcaption>
            </figure>
          </div>
        )}

        {/* 4 Brand Stages */}
        <div className="border-t border-[#C6A15B]/25 pt-12">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#C6A15B] mb-6">
            Four Disciplined Stages
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_STAGES.map((stage) => (
              <div key={stage.n} className="border-t border-[#C6A15B]/30 pt-5">
                <p className="font-display text-3xl text-[#C6A15B] mb-2">{stage.n}</p>
                <h3 className="font-display text-xl text-[#F7F4EC] mb-2">{stage.title}</h3>
                <p className="text-sm text-[#F7F4EC]/70 leading-relaxed">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
