'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExtendedProps } from '../../utils/types/global-types';

// Props interface
interface Props extends ExtendedProps {
  delay?: number;
  duration?: number;
  initialOpacity?: number;
  initialY?: number;
  initialX?: number;
  animateOpacity?: number;
  animateY?: number;
  animateX?: number;
}

/**
 * Component representing a motion div
 */
export default function MotionDiv({
  delay = 0,
  duration = 0.4,
  initialOpacity = 0,
  initialY = -200,
  initialX = 0,
  animateOpacity = 1,
  animateY = 0,
  animateX = 0,
  className,
  style,
  children,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: initialOpacity, y: initialY, x: initialX }}
      animate={{ opacity: animateOpacity, y: animateY, x: animateX }}
      transition={{ duration: duration, delay: delay }}
      className={className}
      style={style}>
      {children}
    </motion.div>
  );
}
