import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';
import { useRef, useEffect, useCallback } from 'react';

const stats = [
  { num: '06', unit: '+', label: 'Strategic Frameworks' },
  { num: '28', unit: '+', label: 'Techniques Deployed' },
  { num: '3', unit: 'D', label: 'Execution Layers' },
  { num: '∞', unit: '', label: 'Growth Potential' },
];

// Particle sphere canvas inspired by Antimatter AI
function ParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.offsetWidth * pixelRatio;
    canvas.height = canvas.offsetHeight * pixelRatio;
    ctx.scale(pixelRatio, pixelRatio);
    const cw = canvas.offsetWidth;
    const ch = canvas.offsetHeight;

    const cx = cw / 2;
    const cy = ch / 2;
    const r = Math.min(cw, ch) * 0.35;
    const t = Date.now() * 0.0003;
    const count = window.innerWidth < 768 ? 260 : 600;

    ctx.clearRect(0, 0, cw, ch);

    // Outer glow
    const grd = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * 1.3);
    grd.addColorStop(0, 'hsla(8, 64%, 50%, 0.06)');
    grd.addColorStop(0.5, 'hsla(38, 40%, 60%, 0.03)');
    grd.addColorStop(1, 'transparent');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, cw, ch);

    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution
      const phi = Math.acos(1 - 2 * (i + 0.5) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i + t;

      const x3d = r * Math.sin(phi) * Math.cos(theta);
      const y3d = r * Math.sin(phi) * Math.sin(theta);
      const z3d = r * Math.cos(phi);

      // Perspective projection
      const perspective = 800;
      const scale = perspective / (perspective + z3d);
      const x2d = cx + x3d * scale;
      const y2d = cy + y3d * scale;

      const alpha = 0.15 + scale * 0.6;
      const size = 0.5 + scale * 1.5;

      // Color interpolation: crimson core → gold edge
      const colorMix = (z3d + r) / (2 * r);
      const hue = 8 + colorMix * 30;
      const sat = 60 + colorMix * 10;
      const light = 45 + colorMix * 20;

      ctx.beginPath();
      ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, ${alpha})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      animRef.current = requestAnimationFrame(draw);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      draw();
      return;
    }
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}

export function CoverHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sphereY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const sphereScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-exp-void flex flex-col">
      {/* Background watermark text - Antimatter style */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.03 } : {}}
          transition={{ duration: 2, delay: 0.5 }}
          className="font-exp-sans text-[clamp(80px,18vw,280px)] font-[900] tracking-[0.05em] uppercase whitespace-nowrap text-exp-text-primary"
        >
          EXPERIENCE LAB
        </motion.div>
      </div>

      {/* Particle sphere - parallax: moves slower than text */}
      <motion.div className="absolute inset-0" style={{ y: prefersReducedMotion ? 0 : sphereY, scale: prefersReducedMotion ? 1 : sphereScale }}>
        <ParticleSphere />
      </motion.div>

      {/* Light ray effect - top-left */}
      <div
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[80%] pointer-events-none"
        style={{
          background: 'conic-gradient(from 120deg at 30% 40%, hsl(var(--exp-accent) / 0.12), transparent 25%, transparent)',
          filter: 'blur(60px)',
        }}
      />

      {/* Main content - centered like Antigravity, parallax: moves faster */}
      <motion.div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-10 md:px-16 text-center" style={{ y: prefersReducedMotion ? 0 : textY }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="exp-section-eyebrow mb-8"
        >
          Strategic Intelligence Lab — 2026
        </motion.div>

        {/* Main Title - Antimatter bold italic style */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-exp-serif text-[clamp(40px,7vw,100px)] font-light leading-[1.05] mb-6 max-w-[900px]"
        >
          <span className="text-exp-text-primary">Architecting </span>
          <em className="text-exp-accent italic font-normal">Digital</em>
          <br />
          <em className="text-exp-accent italic font-normal">Solutions </em>
          <span className="text-exp-text-primary">That Compound</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="font-exp-serif text-base sm:text-lg md:text-xl text-exp-text-secondary max-w-[540px] leading-[1.7] mb-10"
        >
          A living second brain visualizing strategic restructuring,
          hyper-local ecosystems, and AI-native execution frameworks.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="/resume"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
                       bg-exp-accent text-[hsl(var(--exp-void))] font-exp-sans text-sm font-semibold
                       tracking-wider uppercase transition-all duration-300
                       hover:shadow-[0_0_30px_hsl(var(--exp-accent)/0.4)] hover:scale-[1.02]"
          >
            Start Your Journey
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="ml-1">
              <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
                       border border-[hsl(var(--exp-border))] text-exp-text-secondary font-exp-sans text-sm font-semibold
                       tracking-wider uppercase transition-all duration-300
                       hover:border-exp-accent hover:text-exp-accent"
          >
            Work With Me
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom stats bar - Antimatter style */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="relative z-10 border-t border-[hsl(var(--exp-border))]"
      >
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="px-6 sm:px-10 py-6 sm:py-8 flex items-baseline gap-3
                         border-r border-[hsl(var(--exp-border))] last:border-r-0
                         [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r
                         border-b sm:border-b-0"
            >
              <span className="font-exp-serif text-3xl sm:text-4xl md:text-5xl font-light text-exp-accent leading-none">
                {stat.num}
                {stat.unit && <span className="text-lg sm:text-xl text-exp-gold">{stat.unit}</span>}
              </span>
              <span className="font-exp-mono text-[8px] sm:text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary leading-tight">
                {stat.label.split(' ').map((w, j) => (
                  <span key={j} className="block">{w}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
