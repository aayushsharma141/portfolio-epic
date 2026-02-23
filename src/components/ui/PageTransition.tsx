import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Tri-phase cinematic page transition.
 * Falls back to a simple fade when reduced motion is preferred.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <>
      {/* Page content with fade + slide + blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          initial={{ y: 40, filter: 'blur(4px)' }}
          animate={{ y: 0, filter: 'blur(0px)' }}
          exit={{ y: -20, filter: 'blur(2px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>

      {/* Phase 1: Primary curtain — gradient sweep */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-50 pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, hsl(var(--brand-sky)), hsl(var(--exp-purple-electric)))',
          }}
        />
      </motion.div>

      {/* Phase 2: Secondary curtain — background */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[49] bg-background pointer-events-none"
      />

      {/* Phase 3: Tertiary accent bar — thin gradient wipe */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        exit={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        style={{ originX: 1 }}
        className="fixed top-0 left-0 right-0 h-1 z-[51] pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, hsl(var(--brand-sky)), hsl(var(--exp-purple-electric)), hsl(var(--brand-sky)))',
          }}
        />
      </motion.div>
    </>
  );
}
