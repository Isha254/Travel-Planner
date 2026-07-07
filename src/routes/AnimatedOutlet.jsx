import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { pageTransition } from '@/styles/animations';

const noMotionTransition = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  exit: { opacity: 1 },
};

/**
 * Animated outlet wrapper for smooth page transitions between routes.
 */
export default function AnimatedOutlet() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const variants = reducedMotion ? noMotionTransition : pageTransition;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={variants}
        style={{ width: '100%' }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}
