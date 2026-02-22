import { ReactNode, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KineticText } from '@/components/ui/KineticText';
import { MorphDivider } from './MorphDivider';

gsap.registerPlugin(ScrollTrigger);

interface BentoSectionProps {
  label: string;
  index: number;
  children: ReactNode;
  id?: string;
}

export function BentoSection({ label, index, children, id }: BentoSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  // GSAP entrance for children
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>('.bento-child');
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} id={id} className="col-span-2 md:col-span-6 lg:col-span-12">
      {/* SVG Morphing Wave Divider */}
      {index > 0 && <MorphDivider />}

      {/* Section Header with KineticText */}
      <div className="flex items-center gap-4 mb-6 mt-8 first:mt-0">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-exp-text-secondary whitespace-nowrap">
          {String(index + 1).padStart(2, '0')} /
        </span>
        <KineticText
          text={label}
          as="span"
          variant="words"
          className="text-xs font-mono uppercase tracking-[0.2em] text-exp-text-secondary"
          scrollTrigger
          stagger={0.06}
          fromY={20}
          duration={0.6}
        />
        <div className="flex-1 h-px bg-gradient-to-r from-[hsl(262,83%,58%)] to-[hsl(189,94%,43%)] opacity-40 max-w-[60%]" />
      </div>

      {/* Section Content Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6">
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className="bento-child contents">
                {child}
              </div>
            ))
          : (
              <div className="bento-child contents">
                {children}
              </div>
            )}
      </div>
    </div>
  );
}

interface BentoGridProps {
  children: ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <section
      className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6 
                 px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:py-16 lg:py-20 
                 max-w-[1600px] mx-auto"
    >
      {children}
    </section>
  );
}
