import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'section-framework', label: 'Strategic Framework' },
  { id: 'section-vocabulary', label: 'Vocabulary' },
  { id: 'section-execution', label: 'Execution Model' },
  { id: 'section-ecosystem', label: 'Ecosystem' },
  { id: 'section-performance', label: 'Performance' },
];

export function SectionDots() {
  const [activeIndex, setActiveIndex] = useState(0);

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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 6, duration: 0.8 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3"
    >
      {sections.map((section, i) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className="group relative flex items-center"
          aria-label={`Go to ${section.label}`}
        >
          <span
            className={`block rounded-full transition-all duration-300 ${
              i === activeIndex
                ? 'w-2.5 h-2.5 bg-[hsl(189,94%,43%)] shadow-[0_0_8px_hsl(189,94%,43%/0.6)]'
                : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/50'
            }`}
          />
          {/* Tooltip on hover */}
          <span className="absolute right-6 whitespace-nowrap text-xs text-exp-text-secondary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {section.label}
          </span>
        </button>
      ))}
    </motion.div>
  );
}
