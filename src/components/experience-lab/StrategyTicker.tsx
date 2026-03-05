import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const strategies = [
  'Stop Broadcasting, Start Connecting',
  'The 15-Second Brand Story',
  'Trust Before Traffic',
  'Community > Virality',
  'Multi-Touch Before Conversion',
  'Context is the New Content',
  'Attention ≠ Engagement',
  'Build in Public, Scale in Private',
];

export function StrategyTicker() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const items = [...strategies, ...strategies];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 border border-[hsl(var(--exp-border))] overflow-hidden relative py-4 md:py-6
                 bg-[hsl(var(--exp-surface))]"
    >
      <div className="absolute inset-y-0 left-0 w-12 md:w-20 bg-gradient-to-r from-[hsl(var(--exp-surface))] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-12 md:w-20 bg-gradient-to-l from-[hsl(var(--exp-surface))] to-transparent z-10" />

      <div className="flex overflow-hidden group">
        <motion.div
          className="flex gap-6 md:gap-10 px-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
          style={{ willChange: 'transform' }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {items.map((strategy, index) => (
            <div
              key={`${strategy}-${index}`}
              className="flex items-center whitespace-nowrap font-exp-sans text-sm md:text-base lg:text-lg font-medium text-exp-text-primary"
            >
              <span className="text-exp-accent text-xl md:text-2xl mr-4 md:mr-6">•</span>
              {strategy}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
