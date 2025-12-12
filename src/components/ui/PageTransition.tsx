import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Premium page transition with curtain effect
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <>
      {/* Page content with fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ 
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1]
        }}
      >
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          exit={{ y: -20 }}
          transition={{ 
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {children}
        </motion.div>
      </motion.div>

      {/* Curtain overlay effect */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ 
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1]
        }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-50 bg-primary pointer-events-none"
      />
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ 
          duration: 0.5,
          delay: 0.1,
          ease: [0.16, 1, 0.3, 1]
        }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[49] bg-background pointer-events-none"
      />
    </>
  );
}