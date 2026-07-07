import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, slideUp } from '@/styles/animations';

/**
 * Staggered page entrance wrapper for app pages.
 */
export function PageMotion({ children, className, style }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {children}
    </motion.div>
  );
}

/**
 * Single animated section within a page.
 */
export function MotionSection({ children, className, style, delay = 0 }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={slideUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
