import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function ExperienceLabIntro() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-exp-void px-4"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95, letterSpacing: '0.05em' }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          letterSpacing: '0.1em',
        }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-widest text-exp-text-primary text-center"
      >
        EXPERIENCE LAB
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
        className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl font-serif italic text-exp-text-primary text-center max-w-2xl leading-relaxed"
      >
        Visualizing the Architecture of
        <br className="hidden sm:block" />
        <span className="hidden sm:inline"> </span>Digital Empires
      </motion.p>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="mt-4 text-sm md:text-base text-exp-text-secondary text-center"
      >
        A living second brain. A curated digital garden.
      </motion.p>

      {/* Scroll Invitation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 3.5 }}
        className="absolute bottom-12 flex flex-col items-center gap-3"
      >
        <motion.span
          className="text-xs text-exp-text-secondary tracking-wider uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll to explore
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-exp-cyan" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
