import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural 3D scroll-linked reveal:
 * Crisp focus without blur filters — 3D perspective tilt, depth scale, and opacity choreography.
 */
export default function ScrollLinkedContent({ children, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.94, 1, 1, 1.03]);
  const y = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [72, 0, 0, -72]);
  const rotateX = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [7, 0, 0, -5]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y, rotateX, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
