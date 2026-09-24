import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function ScrollLinkedContent({
  children,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track this element's position in the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Creative animations tied directly to the scroll wheel
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [120, 0, 0, -120]);
  const filter = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)']);

  return (
    <motion.div 
      ref={ref} 
      style={{ opacity, scale, y, filter }} 
      className={className}
    >
      {children}
    </motion.div>
  );
}
