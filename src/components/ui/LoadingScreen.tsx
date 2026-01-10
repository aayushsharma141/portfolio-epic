import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolio';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const name = personalInfo.name.split(' ')[0]; // "Aayush"
  const letters = name.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -90,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const shimmerVariants = {
    hidden: { x: '-100%' },
    visible: {
      x: '100%',
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: 'easeInOut' as const,
      },
    },
  };

  const taglineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.5,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const glowVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: [0.8, 1.2, 1],
      opacity: [0, 0.6, 0.3],
      transition: {
        delay: 1.8,
        duration: 1,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background noise-overlay overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onAnimationComplete={(definition) => {
        if (definition === 'exit' && onComplete) {
          onComplete();
        }
      }}
    >
      {/* Background glow effects */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        variants={glowVariants}
      >
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 blur-[100px]" />
      </motion.div>

      {/* Animated mesh gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] mesh-gradient"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </div>

      {/* Name with letter animation */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        style={{ perspective: 1000 }}
        variants={containerVariants}
      >
        <div className="flex overflow-hidden">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-heading gradient-text inline-block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            variants={letterVariants}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-heading text-primary inline-block"
          >
            .
          </motion.span>
        </div>

        {/* Shimmer effect overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
          variants={shimmerVariants}
        />
      </motion.div>

      {/* Tagline */}
      <motion.p
        variants={taglineVariants}
        className="relative z-10 mt-6 text-lg sm:text-xl text-muted-foreground font-medium tracking-wide"
      >
        Building with purpose
      </motion.p>

      {/* Loading indicator */}
      <motion.div
        className="relative z-10 mt-12 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-primary"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
