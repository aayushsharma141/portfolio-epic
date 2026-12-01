import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

const sections = [
  { id: 'section-cover', label: 'Cover' },
  { id: 'section-framework', label: 'Framework' },
  { id: 'section-vocabulary', label: 'Vocabulary' },
  { id: 'section-execution', label: 'Execution' },
  { id: 'section-ecosystem', label: 'Ecosystem' },
  { id: 'section-performance', label: 'Performance' },
];

export function SectionDots() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((section, index) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(index);
        },
        { rootMargin: '-40% 0px -40% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed right-7 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
    >
      {sections.map((section, i) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className="group flex items-center gap-2.5 cursor-pointer"
          aria-label={`Go to ${section.label}`}
          aria-current={i === activeIndex ? 'location' : undefined}
        >
          {/* Label - appears on hover */}
          <span className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary
                         opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0
                         transition-all duration-250 whitespace-nowrap
                         group-hover:text-exp-text-primary">
            {section.label}
          </span>

          {/* Dot */}
          <span
            className={`block rounded-full transition-all duration-300 shrink-0 ${
              i === activeIndex
                ? 'w-2 h-2 bg-[hsl(var(--exp-accent))] scale-[1.6] shadow-[0_0_8px_hsl(var(--exp-accent))]'
                : 'w-[5px] h-[5px] bg-[hsl(var(--exp-dim))] group-hover:bg-[hsl(var(--exp-text-primary))]'
            }`}
          />
        </button>
      ))}
    </motion.nav>
  );
}
