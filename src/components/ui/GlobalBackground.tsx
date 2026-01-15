import { motion } from 'framer-motion';

/**
 * Global Subtle Background
 * Site-wide ambient background with animated gradient orbs
 * Lighter than Experience Lab version - for general pages
 */
export function GlobalBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Gradient Orb 1 - Sky Blue */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, hsl(var(--brand-sky)) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, 100, 50, 0],
          y: [0, 50, 100, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 80,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Gradient Orb 2 - Purple Accent */}
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 w-[50vw] h-[50vw] rounded-full opacity-12"
        style={{
          background: 'radial-gradient(circle, hsl(var(--exp-purple-electric)) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
        animate={{
          x: [0, -80, -40, 0],
          y: [0, -60, -120, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
