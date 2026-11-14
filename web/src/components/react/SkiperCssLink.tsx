import React from 'react';

interface Props {
  href: string;
  label: string;
  className?: string;
  external?: boolean;
}

/**
 * Inspired by Skiper UI skiper40 (CssLink)
 * Animated interactive link with expanding gold architectural line,
 * smooth hover elevation, and uppercase tracking.
 */
export default function SkiperCssLink({
  href,
  label,
  className = '',
  external = false,
}: Props) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group relative inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-paper transition-colors duration-300 hover:text-brass-light ${className}`}
    >
      <span className="relative overflow-hidden">
        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
          {label}
        </span>
        <span className="absolute top-0 left-0 inline-block text-brass-light translate-y-full transition-transform duration-300 group-hover:translate-y-0">
          {label}
        </span>
      </span>

      {/* Expanding hairline gold dash */}
      <span className="h-px w-4 bg-brass transition-all duration-300 group-hover:w-8 group-hover:bg-brass-light" />
    </a>
  );
}

