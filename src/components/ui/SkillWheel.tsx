import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import type { SkillCategory } from '@/types';

interface SkillWheelProps {
  categories: SkillCategory[];
}

export function SkillWheel({ categories }: SkillWheelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rotation = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startAngle = useRef(0);

  const segmentAngle = 360 / categories.length;

  // Handle wheel rotation
  const handleRotation = (newIndex: number) => {
    const targetRotation = -newIndex * segmentAngle;
    animate(rotation, targetRotation, {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    });
    setActiveIndex(newIndex);
  };

  // Mouse/Touch drag handling
  const getAngle = (clientX: number, clientY: number) => {
    if (!containerRef.current) return 0;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startAngle.current = getAngle(e.clientX, e.clientY) - rotation.get();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const currentAngle = getAngle(e.clientX, e.clientY);
    const newRotation = currentAngle - startAngle.current;
    rotation.set(newRotation);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    // Snap to nearest segment
    const currentRotation = rotation.get();
    const nearestIndex = Math.round(-currentRotation / segmentAngle) % categories.length;
    const normalizedIndex = nearestIndex < 0 ? nearestIndex + categories.length : nearestIndex;
    handleRotation(normalizedIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        const newIndex = (activeIndex - 1 + categories.length) % categories.length;
        handleRotation(newIndex);
      } else if (e.key === 'ArrowRight') {
        const newIndex = (activeIndex + 1) % categories.length;
        handleRotation(newIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, categories.length]);

  const activeCategory = categories[activeIndex];

  return (
    <div className="flex flex-col lg:flex-row items-center gap-12">
      {/* Wheel Container */}
      <div
        ref={containerRef}
        className="relative w-72 h-72 md:w-80 md:h-80 cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Background circle */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-xl" />
        
        {/* Outer ring */}
        <div className="absolute inset-2 rounded-full border-2 border-border" />
        
        {/* Rotating wheel */}
        <motion.div
          style={{ rotate: rotation }}
          className="absolute inset-0"
        >
          {categories.map((category, index) => {
            const angle = index * segmentAngle;
            const isActive = index === activeIndex;
            
            return (
              <motion.button
                key={category.category}
                onClick={() => handleRotation(index)}
                className="absolute"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${angle}deg) translateY(-120px) rotate(-${angle}deg)`,
                  transformOrigin: '0 0',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.2 : 1,
                    backgroundColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg -translate-x-1/2 -translate-y-1/2"
                >
                  <span className={`text-xs md:text-sm font-medium text-center px-2 leading-tight ${
                    isActive ? 'text-primary-foreground' : 'text-secondary-foreground'
                  }`}>
                    {category.category.split(' ')[0]}
                  </span>
                </motion.div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Center indicator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl">
          <span className="text-primary-foreground text-xs font-bold text-center">SKILLS</span>
        </div>

        {/* Direction indicator */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-primary"
          />
        </div>
      </div>

      {/* Skills display */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 max-w-md"
      >
        <h3 className="text-2xl font-bold mb-6 gradient-text">
          {activeCategory.category}
        </h3>

        <div className="space-y-4">
          {activeCategory.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex justify-between text-sm">
                <span className="font-medium">{skill.name}</span>
                <span className="text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full relative overflow-hidden"
                >
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mt-8">
          {categories.map((_, index) => (
            <button
              key={index}
              onClick={() => handleRotation(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-8 bg-primary'
                  : 'bg-secondary hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-4">
          Drag the wheel or use arrow keys to explore
        </p>
      </motion.div>
    </div>
  );
}
