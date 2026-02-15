import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Cinematic page transition with dual-curtain reveal effect.
 * Primary curtain uses brand gradient, secondary uses background color.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <>
      {/* Page content with fade + slide */}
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

      {/* Primary curtain — gradient sweep */}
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

      {/* Secondary curtain — background color */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[49] bg-background pointer-events-none"
      />
    </>
  );
}
