import { ReactNode, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BentoSectionProps {
  label: string;
  index: number;
  children: ReactNode;
  id?: string;
}

export function BentoSection({ label, index, children, id }: BentoSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Small delay to ensure DOM is settled after AnimatePresence mount
    const timeout = setTimeout(() => {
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
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }, el);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div ref={ref} id={id} className="col-span-2 md:col-span-6 lg:col-span-12">
      {/* Divider line */}
      {index > 0 && <div className="exp-divider" style={{ margin: '60px 0 40px' }} />}

      {/* Section Header - Architectural Eyebrow */}
      <div className="mb-8 mt-8 first:mt-0">
        <div className="exp-section-eyebrow mb-5">
          {String(index + 1).padStart(2, '0')} — {label}
        </div>
      </div>

      {/* Section Content Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6">
      {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className="bento-child col-span-2 md:col-span-6 lg:col-span-12">
                {child}
              </div>
            ))
          : (
              <div className="bento-child col-span-2 md:col-span-6 lg:col-span-12">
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
                 px-6 sm:px-10 md:px-16 lg:px-20 py-16 md:py-24 lg:py-32 
                 max-w-[1600px] mx-auto"
    >
      {children}
    </section>
  );
}
