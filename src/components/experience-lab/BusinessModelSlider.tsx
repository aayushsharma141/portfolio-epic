import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const oldModelKeywords = ['Firefighting', 'Low Margin', 'Commodity', 'Logistical Throughput'];
const newModelKeywords = ['Concierge Protocols', 'High Margin', 'Luxury', 'Economics of Exclusion'];

export function BusinessModelSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    setSliderPosition(x);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(10, Math.min(90, ((touch.clientX - rect.left) / rect.width) * 100));
    setSliderPosition(x);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="col-span-2 md:col-span-3 lg:col-span-4 row-span-2 md:row-span-3 lg:row-span-4
                 border border-[hsl(var(--exp-border))] overflow-hidden relative"
    >
      <div
        ref={containerRef}
        className="relative w-full h-full min-h-[300px] md:min-h-[400px] select-none touch-none"
        onMouseMove={handleMouseMove}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* Old Model (Left) */}
        <div
          className="absolute inset-0 p-6 md:p-8 flex flex-col justify-center"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            background: 'linear-gradient(135deg, hsl(var(--exp-surface)), hsl(var(--exp-surface2)))',
          }}
        >
          <span className="font-exp-mono text-[9px] tracking-[0.2em] uppercase text-exp-text-secondary mb-4">Volume-Driven</span>
          <ul className="space-y-2 md:space-y-3">
            {oldModelKeywords.map((keyword, i) => (
              <motion.li
                key={keyword}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="font-exp-serif text-sm md:text-base lg:text-lg text-exp-text-secondary"
              >
                • {keyword}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* New Model (Right) */}
        <div
          className="absolute inset-0 p-6 md:p-8 flex flex-col justify-center items-end text-right"
          style={{
            clipPath: `inset(0 0 0 ${sliderPosition}%)`,
            background: 'linear-gradient(135deg, hsl(var(--exp-purple-dark)), hsl(var(--exp-accent)))',
          }}
        >
          <span className="font-exp-mono text-[9px] tracking-[0.2em] uppercase text-exp-gold mb-4">Value-Driven</span>
          <ul className="space-y-2 md:space-y-3">
            {newModelKeywords.map((keyword, i) => (
              <motion.li
                key={keyword}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="font-exp-serif text-sm md:text-base lg:text-lg text-exp-text-primary"
              >
                {keyword} •
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 cursor-ew-resize z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, hsl(var(--exp-accent)), hsl(var(--exp-gold)))' }} />
          <div
            className={cn(
              'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
              'w-10 h-10 rounded-full shadow-lg',
              'flex items-center justify-center transition-transform',
              isDragging && 'scale-110'
            )}
            style={{ background: 'hsl(var(--exp-text-primary))' }}
          >
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 rounded" style={{ background: 'hsl(var(--exp-dim))' }} />
              <div className="w-0.5 h-4 rounded" style={{ background: 'hsl(var(--exp-dim))' }} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
