import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

export function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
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
    let isAnimating = false;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }> = [];

    // Warm crimson/gold palette matching the HTML design
    const colors = [
      'hsla(8, 66%, 25%, 0.7)',     // dark red
      'hsla(8, 66%, 47%, 0.6)',     // crimson accent
      'hsla(18, 73%, 67%, 0.5)',    // warm coral
      'hsla(33, 42%, 61%, 0.4)',    // gold
    ];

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

      const vx = mouseX - lastMouseX;
      const vy = mouseY - lastMouseY;
      const velocity = Math.sqrt(vx * vx + vy * vy);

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
        if (!isAnimating) {
          isAnimating = true;
          animationId = requestAnimationFrame(animate);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = `rgba(5, 5, 5, ${0.08 / densityDissipation})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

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

      if (particles.length > 150) {
        particles = particles.slice(-150);
      }

      if (particles.length) {
        animationId = requestAnimationFrame(animate);
      } else {
        isAnimating = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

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
