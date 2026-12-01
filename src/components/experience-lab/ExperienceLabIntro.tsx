import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const titleLine1 = 'EXPERIENCE';
const titleLine2 = 'LAB';

const charVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 1.2 + i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function ExperienceLabIntro({ onSkip }: { onSkip: () => void }) {
  const totalChars = titleLine1.length + titleLine2.length;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4"
      style={{ background: 'hsl(var(--exp-void))' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <button
        type="button"
        onClick={onSkip}
        className="absolute right-5 top-5 z-20 rounded-full border border-[hsl(var(--exp-border))] px-4 py-2 font-exp-mono text-[10px] uppercase tracking-[0.15em] text-exp-text-secondary transition-colors hover:border-[hsl(var(--exp-accent))] hover:text-exp-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Skip intro
      </button>

      {/* Pulsing Atmospheric Orb */}
      <motion.div
        className="absolute rounded-full blur-[120px] pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, hsl(var(--exp-accent) / 0.4), hsl(var(--exp-gold) / 0.1), transparent)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Pill Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mb-6 px-4 py-1.5 border border-[hsl(var(--exp-border))]
                   font-exp-mono text-[9px] tracking-[0.2em] uppercase text-exp-text-secondary"
      >
        Digital Garden v2.0
      </motion.div>

      {/* Main Title - Character Stagger */}
      <h1 className="text-center relative z-10">
        {/* EXPERIENCE */}
        <span className="block text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-exp-sans font-[800] tracking-[0.15em] text-exp-text-primary">
          {titleLine1.split('').map((char, i) => (
            <motion.span
              key={`l1-${i}`}
              custom={i}
              variants={charVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
        {/* LAB - Accent gradient */}
        <span className="block text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-exp-sans font-[800] tracking-[0.15em]">
          {titleLine2.split('').map((char, i) => (
            <motion.span
              key={`l2-${i}`}
              custom={titleLine1.length + i}
              variants={charVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--exp-accent)), hsl(var(--exp-gold)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      </h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.4 }}
        className="mt-6 md:mt-8 font-exp-serif italic text-lg sm:text-xl md:text-2xl text-exp-text-primary text-center max-w-2xl"
      >
        Visualizing the Architecture of Digital Empires
      </motion.p>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1, delay: 3.2 }}
        className="mt-4 font-exp-serif text-sm md:text-base text-exp-text-secondary text-center"
      >
        A living second brain. A curated digital garden.
      </motion.p>

      {/* Scroll Invitation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 3.8 }}
        className="absolute bottom-12 flex flex-col items-center gap-3"
      >
        {/* Horizontal line draw */}
        <motion.div
          className="h-px"
          style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--exp-accent)), transparent)' }}
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ duration: 1, delay: 3.8, ease: 'easeOut' }}
        />
        <motion.span
          className="font-exp-mono text-[9px] text-exp-text-secondary tracking-[0.2em] uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Explore
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-exp-accent" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
