import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BentoGridProps {
  children: ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6 
                 px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:py-16 lg:py-20 
                 max-w-[1600px] mx-auto"
    >
      {children}
    </motion.section>
  );
}
