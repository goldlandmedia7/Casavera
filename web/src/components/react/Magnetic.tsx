import React, { useRef, useState } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/** Subtle magnetic pull toward cursor for CTAs — keeps layout, adds feel. */
export default function Magnetic({ children, className = '', strength = 18 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setPos({
      x: Math.max(-strength, Math.min(strength, x * 0.18)),
      y: Math.max(-strength, Math.min(strength, y * 0.18)),
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: pos.x === 0 && pos.y === 0 ? 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.08s linear',
        display: 'inline-block',
      }}
      className={className}
    >
      {children}
    </div>
  );
}
