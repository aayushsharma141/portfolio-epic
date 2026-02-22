import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { MaturityLabel } from './MaturityLabel';

gsap.registerPlugin(ScrollTrigger);

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

interface FlipCardProps {
  term: string;
  definition: string;
  index: number;
  maturity?: MaturityStage;
}

export function FlipCard({ term, definition, index, maturity }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const handleFlip = () => {
    if (!innerRef.current) return;
    const next = !isFlipped;
    setIsFlipped(next);

    gsap.to(innerRef.current, {
      rotateY: next ? 180 : 0,
      duration: 0.6,
      ease: 'power2.inOut',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  // GSAP entrance
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          delay: index * 0.08,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 md:row-span-2
                 cursor-pointer min-h-[180px] md:min-h-[200px]"
      style={{ perspective: '1000px', opacity: 0 }}
      onClick={handleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Flip card to reveal definition of ${term}`}
      aria-pressed={isFlipped}
    >
      <div
        ref={innerRef}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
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
      </div>
    </div>
  );
}
