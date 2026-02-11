import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BentoSectionProps {
  label: string;
  index: number;
  children: ReactNode;
  id?: string;
}

export function BentoSection({ label, index, children, id }: BentoSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} id={id} className="col-span-2 md:col-span-6 lg:col-span-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex items-center gap-4 mb-6 mt-8 first:mt-0"
      >
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-exp-text-secondary whitespace-nowrap">
          {String(index + 1).padStart(2, '0')} / {label}
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-[hsl(262,83%,58%)] to-[hsl(189,94%,43%)] opacity-40 max-w-[60%]" />
      </motion.div>

      {/* Section Content Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6">
        {Array.isArray(children)
          ? children.map((child, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="contents"
              >
                {child}
              </motion.div>
            ))
          : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="contents"
              >
                {children}
              </motion.div>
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
