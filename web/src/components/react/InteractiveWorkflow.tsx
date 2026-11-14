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
    id: 'conception',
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
    image: '/images/assets/08_home_decor_lifestyle_store.jpg',
  },
  {
    id: 'material',
    number: '02',
    title: 'Material Atelier & 3D Simulation',
    subtitle: 'Sensory Curation',
    description:
      'Hand-selected Calacatta Oro, fluted canaletto walnut, and brushed brass are sampled in real Gulf light. Full-scale photorealistic 3D visualization simulates every twilight shadow before procurement.',
    deliverables: [
      'Tactile physical material moodboard',
      'Photorealistic 8K ray-traced renders',
      'Luminance & architectural lighting plan',
    ],
    metric: '8K',
    metricLabel: 'CGI Precision Standard',
    image: '/images/assets/06_restaurant.jpg',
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
    metricLabel: 'Tolerance Tolerance Gap',
    image: '/images/assets/03_fashion_apparel_store.jpg',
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
    image: '/images/assets/09_salon_spa.jpg',
  },
];

export default function InteractiveWorkflow() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = WORKFLOW_STEPS[activeStep];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32">
      {/* Header Eyebrow & Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brass/40 bg-[#064E3B]/40 text-brass-light text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase mb-4 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-brass animate-pulse"></span>
          Integrated Studio Process
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-display text-paper mb-4 sm:mb-6 leading-tight">
          From First Sketch to White-Glove Handover.
        </h2>
        <p className="text-paper/75 text-sm sm:text-base md:text-lg font-light leading-relaxed">
          Interactive workflow architecture. Click or step through each discipline to explore how we engineer spaces of uncompromising discretion.
        </p>
      </div>

      {/* Interactive Step Navigation Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-8 sm:mb-12">
        {WORKFLOW_STEPS.map((step, index) => {
          const isActive = activeStep === index;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`relative text-left p-3.5 sm:p-5 md:p-6 rounded-md transition-all duration-300 border ${
                isActive
                  ? 'bg-[#064E3B]/70 border-brass shadow-[0_8px_30px_rgba(212,175,55,0.15)] text-paper'
                  : 'bg-[#041F18]/50 border-paper/10 hover:border-brass/40 text-paper/70 hover:text-paper'
              }`}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <span
                  className={`font-display text-xl sm:text-2xl font-light ${
                    isActive ? 'text-brass-light' : 'text-paper/40'
                  }`}
                >
                  {step.number}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="text-[9px] sm:text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full bg-brass text-ink"
                  >
                    Active
                  </motion.span>
                )}
              </div>
              <h3 className="font-display text-xs sm:text-sm md:text-base font-medium leading-snug line-clamp-2">
                {step.subtitle}
              </h3>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage Showcase Card */}
      <div className="relative rounded-lg border border-brass/30 bg-gradient-to-br from-[#064E3B]/40 via-[#041F18]/80 to-[#021C15]/95 backdrop-blur-2xl p-5 sm:p-8 md:p-14 shadow-2xl overflow-hidden">
        {/* Ambient Emerald & Gold Radial Glows */}
        <div className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brass/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#064E3B]/40 blur-[120px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-center relative z-10"
          >
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-brass-light font-display text-4xl sm:text-5xl md:text-6xl font-light">
                  {current.number}
                </span>
                <div className="h-6 sm:h-8 w-px bg-brass/30"></div>
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-brass-light font-semibold">
                  {current.subtitle}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-4xl font-display text-paper leading-tight">
                {current.title}
              </h3>

              <p className="text-paper/80 text-sm sm:text-base md:text-lg leading-relaxed font-light">
                {current.description}
              </p>

              {/* Deliverables Checklist */}
              <div className="border-t border-paper/10 pt-4 sm:pt-6 space-y-2 sm:space-y-3">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-brass-light font-semibold">
                  Key Disciplines & Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-1">
                  {current.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-paper/85">
                      <span className="w-1.5 h-1.5 rounded-full bg-brass flex-none" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metric & Interactive Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 pt-4 sm:pt-6 border-t border-paper/10">
                <div>
                  <p className="font-display text-2xl sm:text-3xl md:text-4xl text-brass-light font-normal">
                    {current.metric}
                  </p>
                  <p className="text-[10px] sm:text-xs text-paper/50 uppercase tracking-widest mt-0.5">
                    {current.metricLabel}
                  </p>
                </div>

                <a
                  href="/services"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-sm bg-emerald-primary text-paper border border-brass/50 text-xs font-bold tracking-[0.16em] uppercase hover:bg-brass hover:text-ink transition-colors shadow-md text-center"
                >
                  <span>Explore Service Details</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Visual Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-md overflow-hidden border border-brass/40 shadow-2xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-[240px] sm:h-[320px] md:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041F18] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex justify-between items-end text-[10px] sm:text-xs text-paper/70 tracking-widest uppercase">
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
