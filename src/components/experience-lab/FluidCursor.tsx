import { useEffect, useRef, useState } from 'react';

// Simplified fluid simulation for cursor effect
export function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for desktop and reduced motion preference
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    const checkReducedMotion = () => {
      setPrefersReducedMotion(
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    };

    checkDesktop();
    checkReducedMotion();

    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }> = [];

    // Enhanced color palette with better density/velocity dissipation
    const colors = [
      'hsla(263, 73%, 28%, 0.7)',  // purple-dark (increased opacity)
      'hsla(262, 83%, 58%, 0.6)',  // purple-electric
      'hsla(189, 94%, 43%, 0.5)',  // cyan-neon
      'hsla(270, 76%, 75%, 0.4)',  // lavender accent
    ];

    // Simulation parameters (tuned per spec)
    const densityDissipation = 3.5;
    const velocityDissipation = 2.0;
    const splatForce = 6000;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    let mouseX = 0;
    let mouseY = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseX = mouseX;
      lastMouseY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Calculate velocity with enhanced force
      const vx = mouseX - lastMouseX;
      const vy = mouseY - lastMouseY;
      const velocity = Math.sqrt(vx * vx + vy * vy);

      // Spawn particles based on velocity with splat force
      if (velocity > 1.5) {
        const count = Math.min(Math.floor(velocity / 2), 8);
        const force = Math.min(velocity * (splatForce / 1000), 15);
        
        for (let i = 0; i < count; i++) {
          particles.push({
            x: mouseX + (Math.random() - 0.5) * 30,
            y: mouseY + (Math.random() - 0.5) * 30,
            vx: vx * 0.25 * force / 10 + (Math.random() - 0.5) * 3,
            vy: vy * 0.25 * force / 10 + (Math.random() - 0.5) * 3,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      // Enhanced fade with density dissipation
      ctx.fillStyle = `rgba(5, 5, 5, ${0.08 / densityDissipation})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles with velocity dissipation
      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= (1 - 0.02 * velocityDissipation);
        p.vy *= (1 - 0.02 * velocityDissipation);
        p.life -= 0.012;

        if (p.life <= 0) return false;

        const radius = p.life * 40;
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, radius
        );
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(0.5, p.color.replace(/[\d.]+\)$/, `${p.life * 0.5})`));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        return true;
      });

      // Limit particles
      if (particles.length > 150) {
        particles = particles.slice(-150);
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isDesktop, prefersReducedMotion]);

  if (!isDesktop || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
