import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function TextReveal({ children, delay = 0, className = '' }: TextRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface LetterRevealProps {
  text: string;
  delay?: number;
  className?: string;
  staggerDelay?: number;
}

export function LetterReveal({ text, delay = 0, className = '', staggerDelay = 0.03 }: LetterRevealProps) {
  const letters = text.split('');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      className={`inline-flex overflow-hidden ${className}`}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block"
          style={{ whiteSpace: letter === ' ' ? 'pre' : 'normal' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

interface WordSwapProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function WordSwap({ words, className = '', interval = 2000 }: WordSwapProps) {
  return (
    <motion.span className={`inline-block ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [20, 0, 0, -20],
          }}
          transition={{
            duration: interval / 1000,
            delay: (index * interval) / 1000,
            repeat: Infinity,
            repeatDelay: ((words.length - 1) * interval) / 1000,
            times: [0, 0.1, 0.9, 1],
          }}
          className="absolute"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}