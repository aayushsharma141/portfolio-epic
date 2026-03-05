import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const metrics = [
  { value: 90, label: 'Strategic Depth', color: 'hsl(var(--exp-accent))' },
  { value: 60, label: 'Execution Speed', color: 'hsl(var(--exp-gold))' },
  { value: 85, label: 'ROI Efficiency', color: 'hsl(var(--exp-accent2))' },
  { value: 95, label: 'Client Retention', color: 'hsl(var(--exp-accent))' },
];

export function PerformanceMeters() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div
      ref={ref}
      className="col-span-2 md:col-span-6 lg:col-span-12
                 grid grid-cols-2 md:grid-cols-4 gap-6"
    >
      {metrics.map((metric, i) => {
        const circumference = 2 * Math.PI * 26; // r=26
        const offset = circumference - (metric.value / 100) * circumference;

        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="p-6 bg-exp-void border border-[hsl(var(--exp-border))]
                       text-center relative overflow-hidden
                       transition-colors duration-300 hover:border-[hsl(var(--exp-accent)/0.4)]"
          >
            {/* Meter */}
            <div className="relative w-16 h-16 mx-auto mb-4">
              <svg width="64" height="64" viewBox="0 0 60 60" className="-rotate-90">
                <circle
                  cx="30" cy="30" r="26"
                  fill="none" strokeWidth="4" strokeLinecap="round"
                  stroke="hsl(var(--exp-dim))"
                />
                <motion.circle
                  cx="30" cy="30" r="26"
                  fill="none" strokeWidth="4" strokeLinecap="round"
                  stroke={metric.color}
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={isInView ? { strokeDashoffset: offset } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-exp-serif text-lg font-bold text-exp-text-primary">
                  {metric.value}
                </span>
              </div>
            </div>

            <div className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary">
              {metric.label}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
