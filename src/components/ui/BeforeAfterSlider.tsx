import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { GripVertical } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  description?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  title,
  description,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition(prev => Math.max(prev - 5, 0));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition(prev => Math.min(prev + 5, 100));
    }
  };

  return (
    <div className="space-y-4">
      {(title || description) && (
        <div className="text-center mb-6">
          {title && <h4 className="text-xl font-semibold mb-2">{title}</h4>}
          {description && <p className="text-muted-foreground text-sm">{description}</p>}
        </div>
      )}

      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none group"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="slider"
        aria-valuenow={sliderPosition}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Before and after comparison slider"
      >
        {/* After image (background) */}
        <div className="absolute inset-0">
          <img
            src={afterImage}
            alt={afterLabel}
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* After label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: sliderPosition < 90 ? 1 : 0 }}
            className="absolute top-4 right-4 px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium"
          >
            {afterLabel}
          </motion.div>
        </div>

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* Before label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: sliderPosition > 10 ? 1 : 0 }}
            className="absolute top-4 left-4 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
          >
            {beforeLabel}
          </motion.div>
        </div>

        {/* Slider line */}
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-background shadow-[0_0_10px_rgba(0,0,0,0.3)]"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          animate={{ 
            boxShadow: isDragging 
              ? '0 0 20px hsl(var(--primary))' 
              : '0 0 10px rgba(0,0,0,0.3)' 
          }}
        >
          {/* Slider handle */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-lg"
            animate={{
              scale: isDragging ? 1.2 : isHovered ? 1.1 : 1,
              borderColor: isDragging ? 'hsl(var(--accent))' : 'hsl(var(--primary))',
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <GripVertical className="size-5 text-primary" />
          </motion.div>
        </motion.div>

        {/* Hint overlay */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isHovered || isDragging ? 0 : 0.8 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none bg-background/20"
        >
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 px-4 py-2 bg-background/90 rounded-full text-sm font-medium"
          >
            <span>←</span>
            <span>Drag to compare</span>
            <span>→</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Percentage indicator */}
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{beforeLabel}: {Math.round(sliderPosition)}%</span>
        <span>{afterLabel}: {Math.round(100 - sliderPosition)}%</span>
      </div>
    </div>
  );
}

// Gallery component for multiple before/after comparisons
interface BeforeAfterGalleryProps {
  items: {
    beforeImage: string;
    afterImage: string;
    title: string;
    description?: string;
  }[];
}

export function BeforeAfterGallery({ items }: BeforeAfterGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-8">
      {/* Main slider */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <BeforeAfterSlider
          beforeImage={items[activeIndex].beforeImage}
          afterImage={items[activeIndex].afterImage}
          title={items[activeIndex].title}
          description={items[activeIndex].description}
          beforeLabel="Before Redesign"
          afterLabel="After Redesign"
        />
      </motion.div>

      {/* Thumbnails */}
      {items.length > 1 && (
        <div className="flex justify-center gap-4">
          {items.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                index === activeIndex
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <img
                src={item.afterImage}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {index === activeIndex && (
                <motion.div
                  layoutId="active-thumbnail"
                  className="absolute inset-0 bg-primary/20"
                />
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
