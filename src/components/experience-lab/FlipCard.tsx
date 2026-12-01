import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

interface FlipCardProps {
  term: string;
  definition: string;
  index: number;
  maturity?: MaturityStage;
}

const maturityColors: Record<MaturityStage, string> = {
  seedling: 'text-amber-400',
  budding: 'text-emerald-400',
  evergreen: 'text-exp-accent',
};

export function FlipCard({ term, definition, index, maturity }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleFlip = () => {
    const next = !isFlipped;
    setIsFlipped(next);
    if (prefersReducedMotion || !innerRef.current) return;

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

  useEffect(() => {
    if (prefersReducedMotion) return;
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
  }, [index, prefersReducedMotion]);

  return (
    <div
      ref={cardRef}
      className="col-span-1 md:col-span-2 lg:col-span-3 row-span-1 md:row-span-2
                 cursor-pointer min-h-[180px] md:min-h-[200px]"
      style={{ perspective: '1000px' }}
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
        {/* Front - Pillar style */}
        <div
          hidden={prefersReducedMotion && isFlipped}
          className="absolute inset-0 exp-pillar flex flex-col items-start justify-center backface-hidden"
        >
          {/* Number */}
          <div className="font-exp-serif text-4xl font-light text-[hsl(var(--exp-dim))] leading-none mb-3">
            {String(index + 1).padStart(2, '0')}
          </div>
          <h3 className="font-exp-sans text-sm md:text-base font-bold tracking-[0.08em] uppercase text-exp-text-primary">
            {term}
          </h3>
          {maturity && (
            <span className={cn('font-exp-mono text-[8px] tracking-[0.15em] uppercase mt-2', maturityColors[maturity])}>
              {maturity}
            </span>
          )}
        </div>

        {/* Back */}
        <div
          hidden={prefersReducedMotion && !isFlipped}
          className={`absolute inset-0 flex items-center justify-center p-4 md:p-6 text-center ${prefersReducedMotion ? '' : 'backface-hidden rotate-y-180'}`}
          style={{ background: 'linear-gradient(135deg, hsl(var(--exp-purple-dark)), hsl(var(--exp-accent)))' }}
        >
          <p className="font-exp-serif text-sm md:text-base text-[hsl(var(--exp-text-primary))] leading-relaxed">
            {definition}
          </p>
        </div>
      </div>
    </div>
  );
}
