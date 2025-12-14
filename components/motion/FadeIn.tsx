'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

type FadeInProps = HTMLMotionProps<'div'> & {
  delay?: number;
};

export function FadeIn({ delay = 0, children, ...props }: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...props}
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 16,
              filter: 'blur(8px)'
            }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)'
            }
      }
      viewport={{ once: true, margin: '-80px' }}
      transition={
        shouldReduceMotion
          ? undefined
          : {
              duration: 0.65,
              delay,
              ease: [0.16, 1, 0.3, 1]
            }
      }
    >
      {children}
    </motion.div>
  );
}
