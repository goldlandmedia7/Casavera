import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural Editorial Plate:
 * Deep Forest Green (#173F32) surface with 1px Champagne Gold (#C6A15B) hairline border,
 * draughtsman corner registration ticks, and restrained 3D perspective tilt.
 */
export default function SpotlightCard({ children, className = '' }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 160 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
      mouseX.set(x / rect.width - 0.5);
      mouseY.set(y / rect.height - 0.5);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
      }}
      className={`relative transition-shadow duration-300 will-change-transform ${className}`}
    >
      <div className="editorial-plate relative h-full w-full p-7 sm:p-9 md:p-10">
        {/* Draughtsman corner registration marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t border-r border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b border-l border-brass" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brass" />

        {/* Subtle Champagne Gold specular sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(198, 161, 91, 0.11), transparent 65%)`,
          }}
        />

        <div style={{ transform: 'translateZ(18px)' }} className="relative z-10">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
