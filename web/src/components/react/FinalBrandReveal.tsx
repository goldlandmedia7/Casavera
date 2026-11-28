'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface FinalBrandRevealProps {
  eyebrow?: string;
  statement?: string;
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function FinalBrandReveal({
  eyebrow = 'Casavera Interiors · Dubai',
  statement = "Let's build something worth keeping.",
  subcopy = 'One studio from architectural shell to final styling — residences, workplaces and hospitality spaces across Dubai.',
  ctaLabel = 'BOOK A CONSULTATION',
  ctaHref = '/contact',
  secondaryLabel = 'VIEW SELECTED WORK',
  secondaryHref = '/work',
}: FinalBrandRevealProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#0E2920] text-[#F7F4EC] py-24 md:py-32 px-5 md:px-10 border-t border-[#C6A15B]/25"
      aria-label="Closing architectural statement"
    >
      {/* Subtle static architectural backdrop */}
      <img
        src="/casavera/room-build/frames/frame-025.webp"
        alt="Completed Casavera luxury living room interior"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(23,63,50,0.68) 0%, rgba(14,41,32,0.94) 75%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-[#C6A15B]/70" />
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#E2C891]">{eyebrow}</span>
          <span className="h-px w-8 bg-[#C6A15B]/70" />
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.06] text-[#F7F4EC] mb-6">
          {statement}
        </h2>

        <p className="text-base md:text-lg font-light text-[#F7F4EC]/78 max-w-2xl mx-auto leading-relaxed mb-10">
          {subcopy}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={ctaHref}
            className="px-8 py-4 bg-[#C6A15B] text-[#0E2920] text-xs font-bold tracking-[0.18em] hover:bg-[#E2C891] transition-colors"
          >
            {ctaLabel}
          </a>
          <a
            href={secondaryHref}
            className="px-8 py-4 border border-[#C6A15B]/55 text-[#F7F4EC] text-xs font-bold tracking-[0.18em] hover:bg-[#173F32] transition-colors"
          >
            {secondaryLabel}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
