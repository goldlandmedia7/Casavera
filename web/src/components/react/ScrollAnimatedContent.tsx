import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}

export default function ScrollAnimatedContent({
  children,
  className = '',
  distance = 100, // percentage to move
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth the scroll progress to match the 3D frame's cinematic feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Move from right (+distance%) to left (-distance%)
  const x = useTransform(smoothProgress, [0, 1], [`${distance}%`, `-${distance}%`]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className={`w-full overflow-hidden ${className}`}>
      <motion.div style={{ x, opacity }} className="w-full whitespace-nowrap">
        {children}
      </motion.div>
    </div>
  );
}
