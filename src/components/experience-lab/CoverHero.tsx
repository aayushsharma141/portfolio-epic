import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { num: '06', unit: '+', label: 'Strategic Frameworks' },
  { num: '28', unit: '+', label: 'Techniques Deployed' },
  { num: '3', unit: 'D', label: 'Execution Layers' },
  { num: '∞', unit: '', label: 'Growth Potential' },
];

const tags = [
  'Hyperlocal Strategy', 'Multi-Touch Attribution', 'AI-Native Execution',
  'Economics of Exclusion', 'Dark Social', 'Concierge Protocols',
  'Blue Ocean Strategy', 'LTV Optimization', 'Community Flywheel',
  'Strategic Moats', 'Digital Garden', 'Value Architecture',
];

// Floating particles for the cover
function CoverParticles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      const x = Math.random() * 100;
      const dur = 6 + Math.random() * 12;
      const delay = Math.random() * 8;
      const drift = (Math.random() - 0.5) * 80;
      const size = 1 + Math.random() * 2;
      p.style.cssText = `
        position:absolute; left:${x}%; bottom:${Math.random() * 20}%;
        width:${size}px; height:${size}px;
        background:hsl(var(--exp-accent)); border-radius:50%;
        animation: particle-float-exp ${dur}s linear infinite;
        animation-delay: ${delay}s; opacity:0;
        --drift: ${drift}px;
      `;
      el.appendChild(p);
    }
  }, []);

  return <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none" />;
}

export function CoverHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-exp-void">
      <CoverParticles />

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left - Content */}
        <div className="relative flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-20 py-24 lg:py-32 border-r border-[hsl(var(--exp-border))]">
          {/* Radial glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 20% 50%, hsl(var(--exp-accent) / 0.08) 0%, transparent 70%)' }}
          />

          {/* Doc meta eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="exp-section-eyebrow mb-10"
          >
            Strategic Intelligence Lab — 2026
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-exp-sans text-sm sm:text-base md:text-lg font-[800] tracking-[0.3em] uppercase text-exp-text-secondary mb-6"
          >
            Experience Lab
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-exp-serif text-[clamp(42px,6vw,96px)] font-light leading-[1.0] mb-2"
          >
            <span className="text-exp-text-primary">Architecting</span>
            <br />
            <em className="text-exp-accent italic block">Digital Empires</em>
            <span className="text-exp-text-primary">with Precision</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="font-exp-serif text-base sm:text-lg text-exp-text-secondary max-w-[440px] leading-[1.7] mb-12"
          >
            A living second brain visualizing strategic restructuring, 
            hyper-local ecosystems, and AI-native execution frameworks 
            for businesses that compound value over time.
          </motion.p>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-wrap gap-2"
          >
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.3 + i * 0.05 }}
                className="exp-tag"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Right - Stats Grid */}
        <div className="relative bg-exp-surface hidden lg:grid grid-rows-[1fr_auto] overflow-hidden">
          {/* Grid lines overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                linear-gradient(135deg, transparent 40%, hsl(var(--exp-accent) / 0.04) 100%),
                repeating-linear-gradient(0deg, transparent, transparent 59px, hsl(0 0% 100% / 0.02) 60px),
                repeating-linear-gradient(90deg, transparent, transparent 59px, hsl(0 0% 100% / 0.02) 60px)
              `
            }}
          />

          {/* Stats */}
          <div className="grid grid-cols-2 gap-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.0 + i * 0.15 }}
                className="p-10 xl:p-12 flex flex-col justify-end relative overflow-hidden
                           border-r border-b border-[hsl(var(--exp-border))]
                           transition-colors duration-300 hover:bg-[hsl(var(--exp-accent)/0.04)]
                           last:border-r-0 [&:nth-child(even)]:border-r-0"
              >
                <div className="font-exp-serif text-[64px] font-light leading-none text-exp-accent mb-2">
                  {stat.num}
                  {stat.unit && <span className="text-2xl text-exp-gold">{stat.unit}</span>}
                </div>
                <div className="font-exp-mono text-[9px] tracking-[0.2em] uppercase text-exp-text-secondary">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="px-10 py-6 border-t border-[hsl(var(--exp-border))] flex items-center justify-between">
            <span className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary">
              Version 2.0 — Mar 2026
            </span>
            <span className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary">
              Digital Garden · Living Document
            </span>
          </div>
        </div>
      </div>

      {/* Mobile stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-[hsl(var(--exp-border))] lg:hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 border-r border-b border-[hsl(var(--exp-border))] last:border-r-0 [&:nth-child(even)]:border-r-0 sm:[&:nth-child(even)]:border-r sm:[&:last-child]:border-r-0">
            <div className="font-exp-serif text-3xl font-light text-exp-accent">
              {stat.num}<span className="text-lg text-exp-gold">{stat.unit}</span>
            </div>
            <div className="font-exp-mono text-[8px] tracking-[0.15em] uppercase text-exp-text-secondary mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* CSS for particles */}
      <style>{`
        @keyframes particle-float-exp {
          0% { opacity: 0; transform: translateY(0) translateX(0); }
          10% { opacity: 0.6; }
          90% { opacity: 0.3; }
          100% { opacity: 0; transform: translateY(-200px) translateX(var(--drift)); }
        }
      `}</style>
    </section>
  );
}
