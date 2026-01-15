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
                 exp-glass-card overflow-hidden relative"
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
          className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 grayscale-50 p-6 md:p-8 flex flex-col justify-center"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <span className="text-xs md:text-sm uppercase tracking-wider text-neutral-400 mb-4">Volume-Driven</span>
          <ul className="space-y-2 md:space-y-3">
            {oldModelKeywords.map((keyword, i) => (
              <motion.li
                key={keyword}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-sm md:text-base lg:text-lg text-neutral-300"
              >
                • {keyword}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* New Model (Right) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-exp-purple-dark to-exp-purple-electric p-6 md:p-8 flex flex-col justify-center items-end text-right"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          <span className="text-xs md:text-sm uppercase tracking-wider text-exp-purple-lavender mb-4">Value-Driven</span>
          <ul className="space-y-2 md:space-y-3">
            {newModelKeywords.map((keyword, i) => (
              <motion.li
                key={keyword}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-sm md:text-base lg:text-lg text-white"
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
          <div className="absolute inset-0 bg-gradient-to-b from-exp-cyan to-exp-lime" />
          <div
            className={cn(
              'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
              'w-10 h-10 rounded-full bg-white shadow-lg',
              'flex items-center justify-center transition-transform',
              isDragging && 'scale-110'
            )}
          >
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-neutral-400 rounded" />
              <div className="w-0.5 h-4 bg-neutral-400 rounded" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
