'use client';
import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ArchitecturalFrameSequence from './ArchitecturalFrameSequence';

interface SceneDef {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  frameRange: [number, number];
  tags: string[];
  showExplodedPreview?: boolean;
  cta?: { label: string; href: string };
}

const SCENES: SceneDef[] = [
  {
    id: 'beginning',
    number: '01',
    title: 'The Beginning',
    subtitle: 'Spaces with Intent.',
    description:
      'Every Casavera commission begins before a wall is drawn — studying natural Dubai daylight, Calacatta Oro veining, and how a space should feel in quiet stillness.',
    frameRange: [1, 3],
    tags: ['Calacatta Oro', 'Light Study', 'Proportion'],
  },
  {
    id: 'architecture',
    number: '02',
    title: 'From Vision to Architecture',
    subtitle: 'Bare shell to spatial rhythm.',
    description:
      'Concrete structure, double-height glazing, and primary sightlines are resolved first. Thresholds, staircases, and concealed MEP routes are coordinated on paper before site work begins.',
    frameRange: [4, 7],
    tags: ['Structural Shell', 'Sightlines', 'MEP Coordination'],
  },
  {
    id: 'atelier',
    number: '03',
    title: 'The Material Atelier',
    subtitle: 'Calacatta Oro · Champagne Brass · Canaletto Walnut · Verde Imperial.',
    description:
      'Bookmatched marble monoliths meet vertical fluted Canaletto walnut, hand-brushed champagne brass shadow reveals, and deep Verde Imperial velvet accents.',
    frameRange: [8, 12],
    tags: ['Calacatta Oro', 'Champagne Brass', 'Canaletto Walnut', 'Verde Imperial'],
  },
  {
    id: 'living',
    number: '04',
    title: 'The Art of Spatial Living',
    subtitle: 'Furnishing, lighting & quiet atmosphere.',
    description:
      'Bespoke seating, sculptural brass ring luminaires, and calibrated cove lighting transform architectural structure into an effortless residence.',
    frameRange: [13, 18],
    tags: ['Bespoke Furniture', 'Architectural Lighting', 'Joinery'],
  },
  {
    id: 'craft',
    number: '05',
    title: 'Our Philosophy and Craft',
    subtitle: 'Four architectural layers, one accountable team.',
    description:
      'Flooring & stone, fluted wall joinery, coffered ceiling lighting, and bespoke furniture are engineered as a single coordinated assembly.',
    frameRange: [19, 22],
    tags: ['Flooring & Stone', 'Wall Joinery', 'Ceiling & Lighting', 'Furniture'],
    showExplodedPreview: true,
  },
  {
    id: 'statement',
    number: '06',
    title: 'The Completed Residence',
    subtitle: "Let's build something worth keeping.",
    description:
      'Handed over snagged, styled, and documented — built so the design intent survives every trade and ages gracefully.',
    frameRange: [23, 25],
    tags: ['Turnkey Handover', 'Dubai, UAE'],
    cta: { label: 'BOOK A CONSULTATION', href: '/contact' },
  },
];

function getSceneForFrame(frame: number): SceneDef {
  for (const s of SCENES) {
    if (frame >= s.frameRange[0] && frame <= s.frameRange[1]) return s;
  }
  return SCENES[SCENES.length - 1];
}

export default function CinematicScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFrame, setActiveFrame] = useState(1);
  const [progress, setProgress] = useState(0);

  const currentScene = getSceneForFrame(activeFrame);

  const jumpToScene = (scene: SceneDef) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const midFrame = (scene.frameRange[0] + scene.frameRange[1]) * 0.5;
    const targetProgress = (midFrame - 1) / 24;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={containerRef}
      aria-label="Casavera 3D Architectural Storytelling"
      className="relative h-[420vh] bg-[#0E2920] text-[#F7F4EC] overflow-x-clip"
    >
      {/* Sticky 100vh viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* 25-Frame Scroll-Synced Architectural Canvas (explicitly full-bleed absolute layer) */}
        <div className="absolute inset-0 w-full h-full z-0">
          <ArchitecturalFrameSequence
            urlBase="/casavera/room-build/frames/frame-"
            startFrame={1}
            endFrame={25}
            extension=".webp"
            scrollTargetRef={containerRef}
            onFrameChange={(frame, p) => {
              setActiveFrame(frame);
              setProgress(p);
            }}
            ariaLabel="Progressive 25-frame transformation of a Casavera luxury Dubai living room from bare shell to furnished residence"
            className="w-full h-full"
          />
        </div>

        {/* Subtle editorial gradient scrims for legibility without hiding the room */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,41,32,0.58) 0%, rgba(14,41,32,0.04) 26%, rgba(14,41,32,0.04) 64%, rgba(14,41,32,0.78) 100%)',
          }}
        />

        {/* Top bar: Scene indicator + frame counter */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 pt-24 md:pt-28 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C6A15B]" />
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#E2C891]">
              Casavera Atelier · Scroll Experience
            </span>
          </div>
          <div className="text-[11px] tracking-[0.24em] uppercase text-[#F7F4EC]/80 font-mono">
            FRAME {activeFrame.toString().padStart(2, '0')} / 25
          </div>
        </div>

        {/* Middle-right optional Exploded Layer preview during Scene 05 */}
        <AnimatePresence>
          {currentScene.showExplodedPreview && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.35 }}
              className="hidden lg:block relative z-10 max-w-7xl w-full mx-auto px-10 pointer-events-none"
            >
              <div className="ml-auto w-80 border border-[#C6A15B]/45 bg-[#0E2920]/90 backdrop-blur-md p-3 shadow-2xl">
                <img
                  src="/casavera/storyboard-exploded/frames/frame-013.webp"
                  alt="Exploded architectural layers: ceiling, wall panels, furniture and flooring"
                  className="w-full h-auto aspect-video object-cover border border-[#C6A15B]/25"
                  loading="lazy"
                  decoding="async"
                />
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#E2C891] mt-2">
                  Exploded Assembly · 4 Coordinated Layers
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Narrative Overlay + Chapter Rail */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 pb-8 md:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            {/* Active Scene Card */}
            <div className="lg:col-span-7 bg-[#0E2920]/82 backdrop-blur-md border border-[#C6A15B]/35 p-6 md:p-8 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-mono tracking-[0.24em] text-[#C6A15B]">
                      SCENE {currentScene.number}
                    </span>
                    <span className="h-px w-5 bg-[#C6A15B]/50" />
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#E2C891]">
                      {currentScene.subtitle}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F7F4EC] leading-[1.08] mb-3">
                    {currentScene.title}
                  </h2>

                  <p className="text-sm md:text-base text-[#F7F4EC]/80 font-light leading-relaxed mb-5 max-w-2xl">
                    {currentScene.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {currentScene.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 border border-[#C6A15B]/35 text-[#E2C891] bg-[#173F32]/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {currentScene.cta && (
                      <a
                        href={currentScene.cta.href}
                        className="px-5 py-2.5 bg-[#C6A15B] text-[#0E2920] text-xs font-bold tracking-[0.16em] hover:bg-[#E2C891] transition-colors"
                      >
                        {currentScene.cta.label}
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Scene Navigation Rail */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
                {SCENES.map((s) => {
                  const isActive = s.id === currentScene.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToScene(s)}
                      className={`text-left px-3 py-2.5 border transition-all duration-200 ${
                        isActive
                          ? 'bg-[#C6A15B] text-[#0E2920] border-[#C6A15B] font-semibold'
                          : 'bg-[#0E2920]/75 text-[#F7F4EC]/75 border-[#C6A15B]/25 hover:border-[#C6A15B]/60'
                      }`}
                    >
                      <span className="block text-[10px] tracking-[0.2em] opacity-80">{s.number}</span>
                      <span className="block text-[11px] truncate">{s.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Smooth Progress Bar */}
              <div className="w-full h-[2px] bg-[#F7F4EC]/15 overflow-hidden">
                <div
                  className="h-full bg-[#C6A15B] transition-all duration-100"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
