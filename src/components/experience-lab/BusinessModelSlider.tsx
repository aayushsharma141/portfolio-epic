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
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const updateSliderPosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const x = Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100));
    setSliderPosition(x);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) updateSliderPosition(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSliderPosition((position) => Math.max(10, position - step));
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSliderPosition((position) => Math.min(90, position + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(10);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(90);
    }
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
        className="relative w-full h-full min-h-[300px] md:min-h-[400px] select-none touch-pan-y"
        onPointerMove={handlePointerMove}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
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
          role="slider"
          tabIndex={0}
          aria-label="Compare volume-driven and value-driven business models"
          aria-valuemin={10}
          aria-valuemax={90}
          aria-valuenow={Math.round(sliderPosition)}
          onPointerDown={(e) => {
            e.currentTarget.focus();
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            setIsDragging(true);
            updateSliderPosition(e.clientX);
          }}
          onKeyDown={handleKeyDown}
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
