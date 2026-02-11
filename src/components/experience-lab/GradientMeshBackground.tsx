import { motion } from 'framer-motion';

const floatingOrbs = [
  { size: 50, top: '15%', left: '8%', duration: 45, opacity: 0.12 },
  { size: 65, top: '60%', left: '85%', duration: 55, opacity: 0.15 },
  { size: 40, top: '75%', left: '15%', duration: 65, opacity: 0.1 },
  { size: 70, top: '25%', left: '75%', duration: 50, opacity: 0.13 },
];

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
        transition={{ duration: 60, repeat: Infinity, ease: 'easeInOut' }}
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
        transition={{ duration: 70, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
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
        transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Glass Orbs */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/10 backdrop-blur-sm"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: 'radial-gradient(circle, hsl(262 83% 58% / 0.15), hsl(0 0% 100% / 0.03))',
            opacity: orb.opacity,
          }}
          animate={{
            y: [0, -20, 10, -15, 0],
            x: [0, 10, -8, 5, 0],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Larger Atmospheric Orb */}
      <motion.div
        className="absolute rounded-full border border-white/5"
        style={{
          width: 120,
          height: 120,
          top: '45%',
          right: '20%',
          background: 'radial-gradient(circle, hsl(262 83% 58% / 0.2), transparent)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.25, 0.15],
          y: [0, -15, 0],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Horizontal Atmospheric Band */}
      <div
        className="absolute left-0 right-0 h-[1px] opacity-10 pointer-events-none"
        style={{
          top: '50%',
          background: 'linear-gradient(90deg, transparent, hsl(262 83% 58% / 0.5), hsl(189 94% 43% / 0.3), transparent)',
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
