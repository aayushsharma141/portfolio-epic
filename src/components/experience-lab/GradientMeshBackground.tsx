import { motion } from 'framer-motion';

export function GradientMeshBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: 'hsl(var(--exp-void))' }}>
      {/* Slow-drifting crimson orb */}
      <motion.div
        className="absolute w-[60vw] h-[60vw] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'hsl(var(--exp-purple-dark))',
          top: '-20%',
          left: '-10%',
        }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 60, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary warm glow */}
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full opacity-15 blur-[100px]"
        style={{
          background: 'hsl(var(--exp-accent))',
          bottom: '-20%',
          right: '-10%',
        }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{ duration: 70, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Subtle gold accent */}
      <motion.div
        className="absolute w-[40vw] h-[40vw] rounded-full opacity-10 blur-[90px]"
        style={{
          background: 'hsl(var(--exp-gold))',
          top: '30%',
          left: '25%',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grid overlay like the HTML */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 59px, hsl(0 0% 100% / 0.5) 60px),
            repeating-linear-gradient(90deg, transparent, transparent 59px, hsl(0 0% 100% / 0.5) 60px)
          `,
        }}
      />

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
