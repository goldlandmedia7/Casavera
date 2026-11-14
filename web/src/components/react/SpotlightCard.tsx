import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Props {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
}

/**
 * Inspired by Vengeance UI 3D Spotlight Card.
 * Combines 3D gyro perspective tilt, mouse-tracking dynamic specular highlight,
 * and a glowing gold/emerald border that illuminates on hover.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(212, 175, 55, 0.15)',
  borderColor = 'rgba(212, 175, 55, 0.45)',
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for 3D tilt
  const springConfig = { damping: 20, stiffness: 180 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    // Normalize coordinates between -0.5 and 0.5 for tilt
    const normX = (x / rect.width) - 0.5;
    const normY = (y / rect.height) - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  }, [mouseX, mouseY]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
      }}
      className={`relative overflow-hidden rounded-md transition-shadow duration-300 will-change-transform ${className}`}
    >
      {/* Dynamic Gold/Emerald Border Spotlight Layer */}
      <div
        className="pointer-events-none absolute -inset-px rounded-md opacity-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${borderColor}, transparent 70%)`,
        }}
      />

      {/* Internal Background and Specular Glow */}
      <div className="relative h-full w-full rounded-md bg-[#041F18]/85 backdrop-blur-xl border border-paper/10 p-7">
        {/* Specular Radial Spotlight Follower */}
        <div
          className="pointer-events-none absolute inset-0 rounded-md opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 65%)`,
          }}
        />

        {/* Content with 3D elevation */}
        <div style={{ transform: 'translateZ(24px)' }} className="relative z-10">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

