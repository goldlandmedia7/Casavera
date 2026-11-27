import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metric: string;
  metricLabel: string;
  image: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'vision',
    number: '01',
    title: 'Spatial Conception & Masterplanning',
    subtitle: 'Architectural Vision',
    description:
      'We map sunlight trajectories, acoustic contours, and private sightlines across the residence. Space planning precedes any aesthetic decision so flow and proportions are resolved first.',
    deliverables: [
      'Comprehensive spatial flow matrix',
      'Solar orientation & daylight studies',
      'Preliminary 3D volume modeling',
    ],
    metric: '100%',
    metricLabel: 'Spatial Intent Resolved',
    image: '/images/hd_villa_living.jpg',
  },
  {
    id: 'material',
    number: '02',
    title: 'Material Atelier & 3D Simulation',
    subtitle: 'Sensory Curation',
    description:
      'Hand-selected Calacatta Oro, fluted canaletto walnut, and champagne brass are sampled in real Gulf light. Full-scale photorealistic 3D visualization simulates every twilight shadow before procurement.',
    deliverables: [
      'Tactile physical material moodboard',
      'Photorealistic 8K ray-traced renders',
      'Luminance & architectural lighting plan',
    ],
    metric: '8K',
    metricLabel: 'CGI Precision Standard',
    image: '/images/hd_marble_brass.jpg',
  },
  {
    id: 'engineering',
    number: '03',
    title: 'Turnkey Joinery & Engineering',
    subtitle: 'Execution Under One Roof',
    description:
      'One accountable in-house team executes custom millwork, concealed MEP, and micro-flush junctions. The people who designed the ceiling reveals supervise the master carpenters on site.',
    deliverables: [
      'Detailed millwork production shop-drawings',
      'Integrated HVAC & ambient cove coordination',
      'Daily site supervision & quality audits',
    ],
    metric: '0mm',
    metricLabel: 'Tolerance Gap',
    image: '/images/hd_joinery_atelier.jpg',
  },
  {
    id: 'handover',
    number: '04',
    title: 'Staging & White-Glove Handover',
    subtitle: 'Discreet Completion',
    description:
      'Bespoke Italian furnishings placed, art curation hung, scent design set, and smart home scenes programmed. The residence is handed over move-in ready with lifetime studio accountability.',
    deliverables: [
      'Curatorial white-glove staging',
      'Turnkey handover dossier & asset warranties',
      'Ongoing post-move atelier support',
    ],
    metric: 'Day 1',
    metricLabel: 'Ready for Living',
    image: '/images/hd_dining_penthouse.jpg',
  },
];

export default function InteractiveWorkflow() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = WORKFLOW_STEPS[activeStep];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brass/25 pb-8 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-brass" />
            <span className="eyebrow text-brass-light tracking-[0.26em]">
              Integrated Studio Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display text-paper leading-[1.06]">
            From First Sketch to White-Glove Handover.
          </h2>
        </div>
        <p className="max-w-md text-paper/75 text-sm sm:text-base font-light leading-relaxed">
          Step through each architectural discipline to see how we engineer spaces of quiet, uncompromising discretion.
        </p>
      </div>

      {/* Architectural Tab Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 border border-brass/25 bg-ink/80 backdrop-blur-md mb-8 sm:mb-10">
        {WORKFLOW_STEPS.map((step, index) => {
          const isActive = activeStep === index;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`relative text-left p-4 sm:p-6 transition-colors duration-300 border-b md:border-b-0 border-r border-brass/20 last:border-r-0 ${
                isActive
                  ? 'bg-ink-soft text-paper'
                  : 'text-paper/65 hover:text-paper hover:bg-ink-soft/60'
              }`}
            >
              <div className="flex items-baseline justify-between mb-2">
                <span
                  className={`font-display text-xl sm:text-2xl ${
                    isActive ? 'text-brass-light' : 'text-paper/35'
                  }`}
                >
                  {step.number}
                </span>
                <span className="text-[9px] tracking-[0.22em] uppercase text-brass/75">
                  {isActive ? 'Selected' : 'Phase'}
                </span>
              </div>
              <h3 className="font-display text-xs sm:text-sm md:text-base font-normal leading-snug line-clamp-2">
                {step.subtitle}
              </h3>
              {isActive && (
                <motion.div
                  layoutId="workflow-active-rule"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brass"
                  transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Architectural Stage */}
      <div className="editorial-plate p-6 sm:p-8 md:p-14">
        <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t border-l border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t border-r border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b border-r border-brass" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center"
          >
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-brass-light font-display text-4xl sm:text-5xl font-light">
                  {current.number}
                </span>
                <div className="h-7 w-px bg-brass/40" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-brass-light font-semibold">
                  {current.subtitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-paper leading-tight">
                {current.title}
              </h3>

              <p className="text-paper/80 text-sm sm:text-base md:text-lg leading-relaxed font-light">
                {current.description}
              </p>

              {/* Deliverables */}
              <div className="border-t border-brass/20 pt-5 space-y-3">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-brass-light font-semibold">
                  Key Disciplines & Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {current.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-paper/85">
                      <span className="w-2 h-px bg-brass flex-none" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metric & CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-brass/20">
                <div>
                  <p className="font-display text-2xl sm:text-3xl md:text-4xl text-brass-light">
                    {current.metric}
                  </p>
                  <p className="text-[10px] sm:text-xs text-paper/60 uppercase tracking-widest mt-0.5">
                    {current.metricLabel}
                  </p>
                </div>

                <a
                  href="/services"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-emerald-primary text-canvas-ivory border border-brass/60 text-xs font-bold tracking-[0.18em] uppercase hover:bg-gold-primary hover:text-[#0E2920] transition-colors text-center"
                >
                  <span>Explore Service Details</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Visual Frame */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden border border-brass/40 bg-[#0E2920]">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-[250px] sm:h-[320px] md:h-[400px] object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2920]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end text-[10px] sm:text-xs text-paper/80 tracking-[0.22em] uppercase">
                  <span>Phase {current.number} / 04</span>
                  <span className="text-brass-light font-semibold">Dubai Studio</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
