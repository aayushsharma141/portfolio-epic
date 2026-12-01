import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState, useRef, useEffect, useCallback } from 'react';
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
  const lastRotation = useRef(0);

  const segmentAngle = 360 / categories.length;

  // Handle wheel rotation
  const handleRotation = useCallback((newIndex: number) => {
    const normalizedIndex = ((newIndex % categories.length) + categories.length) % categories.length;
    const targetRotation = -normalizedIndex * segmentAngle;

    // Find shortest path to target
    const currentRot = rotation.get();
    const diff = targetRotation - currentRot;
    const normalizedDiff = ((diff + 180) % 360) - 180;
    const finalRotation = currentRot + normalizedDiff;

    animate(rotation, finalRotation, {
      type: 'spring',
      stiffness: 120,
      damping: 25,
    });
    setActiveIndex(normalizedIndex);
    lastRotation.current = finalRotation;
  }, [categories.length, rotation, segmentAngle]);

  // Mouse/Touch drag handling
  const getAngle = (clientX: number, clientY: number) => {
    if (!containerRef.current) return 0;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    isDragging.current = true;
    startAngle.current = getAngle(e.clientX, e.clientY) - rotation.get();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const currentAngle = getAngle(e.clientX, e.clientY);
    const newRotation = currentAngle - startAngle.current;
    rotation.set(newRotation);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    
    // Snap to nearest segment
    const currentRotation = rotation.get();
    const normalizedRotation = ((currentRotation % 360) + 360) % 360;
    const nearestIndex = Math.round(normalizedRotation / segmentAngle);
    const finalIndex = (categories.length - nearestIndex) % categories.length;
    handleRotation(finalIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const newIndex = (activeIndex - 1 + categories.length) % categories.length;
        handleRotation(newIndex);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const newIndex = (activeIndex + 1) % categories.length;
        handleRotation(newIndex);
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => container.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, categories.length, handleRotation]);

  const activeCategory = categories[activeIndex];

  return (
    <div className="flex flex-col lg:flex-row items-center gap-12">
      {/* Wheel Container */}
      <div
        ref={containerRef}
        tabIndex={0}
        role="slider"
        aria-label="Skill wheel - use arrow keys or drag to navigate"
        aria-valuemin={0}
        aria-valuemax={categories.length - 1}
        aria-valuenow={activeIndex}
        aria-valuetext={activeCategory?.category}
        className="relative w-72 h-72 md:w-80 md:h-80 cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-full"
        style={{ touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Background glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl animate-pulse" />
        
        {/* Outer ring */}
        <div className="absolute inset-2 rounded-full border-2 border-primary/30 shadow-lg shadow-primary/10" />
        <div className="absolute inset-4 rounded-full border border-border/50" />
        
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
                onClick={(e) => {
                  e.stopPropagation();
                  handleRotation(index);
                }}
                className="absolute focus:outline-none"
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
                    scale: isActive ? 1.25 : 1,
                    backgroundColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--card))',
                    boxShadow: isActive 
                      ? '0 0 30px hsl(var(--primary) / 0.5), 0 0 60px hsl(var(--primary) / 0.3)' 
                      : '0 4px 20px hsl(var(--background) / 0.5)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/2 border-2 border-border/50"
                >
                  <span className={`text-xs md:text-sm font-semibold text-center px-2 leading-tight transition-colors duration-300 ${
                    isActive ? 'text-primary-foreground' : 'text-foreground'
                  }`}>
                    {category.category.split(' ')[0]}
                  </span>
                </motion.div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Center indicator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
          <span className="text-primary-foreground text-xs font-bold text-center">SKILLS</span>
        </div>

        {/* Direction indicator */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[14px] border-b-primary drop-shadow-lg"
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
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="text-primary font-semibold">{skill.level}%</span>
              </div>
              <div className="h-2.5 bg-card rounded-full overflow-hidden border border-border/50">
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
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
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
              aria-label={`Go to ${categories[index].category}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-8 bg-primary shadow-lg shadow-primary/30'
                  : 'w-2.5 bg-card border border-border hover:bg-primary/30'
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
