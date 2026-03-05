import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function ManifestoTile() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="col-span-2 md:col-span-6 lg:col-span-8 row-span-2 md:row-span-3 lg:row-span-4
                 relative overflow-hidden group
                 border border-[hsl(var(--exp-border))]
                 p-6 sm:p-8 md:p-12 lg:p-16 xl:p-20
                 flex flex-col justify-center"
    >
      {/* Accent glow on hover */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, hsl(var(--exp-glow)), transparent)' }}
        />
      </div>

      {/* Version badge */}
      <div className="exp-section-eyebrow mb-8 relative z-10">
        Strategic Manifesto
      </div>

      <h2 className="font-exp-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[64px] 2xl:text-[72px]
                     font-light leading-[1.05] text-exp-text-primary relative z-10">
        Architecting Digital Empires
        <br />
        <em className="text-exp-accent italic">through Strategic Restructuring,</em>
        <br />
        <span className="text-exp-gold">Hyper-Local Ecosystems,</span>
        <br />
        <span className="text-exp-accent2">and AI-Native Execution.</span>
      </h2>

      <p className="mt-6 md:mt-8 font-exp-serif text-base md:text-lg text-exp-text-secondary leading-relaxed max-w-xl relative z-10">
        A cognitive framework for building businesses that compound value 
        through intentional systems, strategic positioning, and relentless 
        focus on high-margin opportunities.
      </p>
    </motion.div>
  );
}
