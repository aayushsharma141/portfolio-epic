import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { MaturityLabel } from './MaturityLabel';

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

interface FlipCardProps {
  term: string;
  definition: string;
  index: number;
  maturity?: MaturityStage;
}

export function FlipCard({ term, definition, index, maturity }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const handleFlip = () => setIsFlipped(!isFlipped);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 md:row-span-2
                 perspective-1000 cursor-pointer min-h-[180px] md:min-h-[200px]"
      onClick={handleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Flip card to reveal definition of ${term}`}
      aria-pressed={isFlipped}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Front */}
        <div
          className={cn(
            'absolute inset-0 exp-glass-card flex flex-col items-center justify-center p-4 md:p-6 text-center',
            'backface-hidden'
          )}
        >
          {maturity && (
            <MaturityLabel stage={maturity} className="absolute top-2 right-2" />
          )}
          <h3 className="font-serif text-lg md:text-xl lg:text-2xl font-semibold text-exp-text-primary">
            {term}
          </h3>
        </div>

        {/* Back */}
        <div
          className={cn(
            'absolute inset-0 rounded-2xl flex items-center justify-center p-4 md:p-6 text-center',
            'backface-hidden rotate-y-180',
            'bg-gradient-to-br from-exp-purple-dark to-exp-purple-electric'
          )}
        >
          <p className="text-sm md:text-base lg:text-lg text-white leading-relaxed">
            {definition}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
