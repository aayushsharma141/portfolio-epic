import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Premium scroll progress indicator
 * Dual-layer gradient bar with glow effect at the leading edge
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Glow dot follows progress
  const glowX = useTransform(scaleX, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px]">
      {/* Track background */}
      <div className="absolute inset-0 bg-border/20" />

      {/* Progress bar */}
      <motion.div
        className="absolute inset-0 origin-left"
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, hsl(var(--brand-sky)), hsl(var(--exp-cyan)), hsl(var(--exp-purple-electric)))',
        }}
      />

      {/* Leading-edge glow */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-8 h-4 rounded-full pointer-events-none"
        style={{
          left: glowX,
          background: 'radial-gradient(circle, hsl(var(--exp-cyan) / 0.8), transparent)',
          filter: 'blur(6px)',
        }}
      />
    </div>
  );
}
