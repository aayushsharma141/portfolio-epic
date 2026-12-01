import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

const PHRASES = [
  'DESIGN',
  '✦',
  'DEVELOP',
  '✦',
  'DELIVER',
  '✦',
  'EVOLVE',
  '✦',
  'CREATE',
  '✦',
  'INNOVATE',
  '✦',
];

/**
 * Scroll-scrubbed horizontal text marquee divider.
 * Text moves left as user scrolls; velocity-reactive via GSAP scrub.
 */
export function ScrollMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      if (!track1Ref.current || !track2Ref.current || !wrapperRef.current) return;

      // Row 1 moves left on scroll
      gsap.to(track1Ref.current, {
        xPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Row 2 moves right on scroll (reverse)
      gsap.to(track2Ref.current, {
        xPercent: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const renderPhrase = (items: string[], baseKey: string) => (
    <>
      {[0, 1].map((dup) =>
        items.map((word, i) => (
          <span
            key={`${baseKey}-${dup}-${i}`}
            className={
              word === '✦'
                ? 'text-brand-sky/60 mx-4 md:mx-8 text-2xl md:text-4xl'
                : 'text-foreground/10 font-bold text-5xl md:text-7xl lg:text-8xl tracking-tighter whitespace-nowrap mx-4 md:mx-8'
            }
          >
            {word}
          </span>
        ))
      )}
    </>
  );

  return (
    <div
      ref={wrapperRef}
      className="relative py-10 md:py-16 overflow-hidden bg-brand-dark select-none"
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-sky/20 to-transparent" />

      {/* Track 1 — moves left */}
      <div
        ref={track1Ref}
        className="flex items-center whitespace-nowrap will-change-transform"
        style={{ transform: 'translateX(0%)' }}
      >
        {renderPhrase(PHRASES, 'r1')}
      </div>

      {/* Track 2 — moves right (reversed phrases, starts offset) */}
      <div
        ref={track2Ref}
        className="flex items-center whitespace-nowrap mt-4 md:mt-6 will-change-transform"
        style={{ transform: 'translateX(-50%)' }}
      >
        {renderPhrase([...PHRASES].reverse(), 'r2')}
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-sky/20 to-transparent" />
    </div>
  );
}
