import { motion } from 'framer-motion';

export function GradientMeshBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-exp-void">
      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute w-[60vw] h-[60vw] rounded-full opacity-40 blur-[120px]"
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
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute w-[60vw] h-[60vw] rounded-full opacity-30 blur-[100px]"
        style={{
          background: 'hsl(var(--exp-purple-electric))',
          bottom: '-20%',
          right: '-10%',
        }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
      
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full opacity-20 blur-[90px]"
        style={{
          background: 'hsl(var(--exp-purple-lavender))',
          top: '30%',
          left: '25%',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: 'easeInOut',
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
