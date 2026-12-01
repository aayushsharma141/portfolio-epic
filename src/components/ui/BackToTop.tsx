import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Magnetic hover: button follows cursor within a radius (disabled for reduced motion)
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current || prefersReducedMotion) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 80;
    if (dist < maxDist) {
      const strength = 0.35;
      setOffset({ x: dx * strength, y: dy * strength });
    }
  }, [prefersReducedMotion]);

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-8 right-8 z-50"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ padding: '20px', margin: '-20px' }}
        >
          <motion.button
            ref={buttonRef}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              x: offset.x,
              translateY: offset.y,
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            transition={{
              x: { type: 'spring', stiffness: 150, damping: 15 },
              translateY: { type: 'spring', stiffness: 150, damping: 15 },
              default: { duration: 0.3 },
            }}
            onClick={scrollToTop}
            className="p-3 rounded-full bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-sm border border-primary/20 hover:bg-primary transition-colors duration-300 glow-effect-subtle"
            aria-label="Scroll to top"
          >
            <ArrowUp className="size-5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
