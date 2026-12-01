import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

/**
 * Antigravity-inspired floating code/tech icons that drift at multiple speeds.
 * Each icon orbits independently with parallax scrub on scroll.
 */

const codeSymbols = [
  '</>',  '{ }',  '( )',  '[ ]',  '&&',  '=>',  '::',  '//',
  '**',   '++',   '!=',   '===',  '...',  '|>',  '??',  '::',
  '<>',   '#',    '@',    '$',    '%',    '~',   '^',   '&',
];

interface FloatingIcon {
  symbol: string;
  x: number;       // % from left
  y: number;       // % from top
  size: number;    // rem
  opacity: number;
  speed: number;   // parallax multiplier
  drift: { x: number; y: number };
  rotation: number;
}

function generateIcons(count: number): FloatingIcon[] {
  const icons: FloatingIcon[] = [];
  for (let i = 0; i < count; i++) {
    icons.push({
      symbol: codeSymbols[i % codeSymbols.length],
      x: Math.random() * 90 + 5,
      y: Math.random() * 90 + 5,
      size: 0.65 + Math.random() * 0.6,
      opacity: 0.06 + Math.random() * 0.12,
      speed: 0.5 + Math.random() * 2,
      drift: {
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 160,
      },
      rotation: Math.random() * 360,
    });
  }
  return icons;
}

interface FloatingIconsProps {
  className?: string;
  count?: number;
  scrollTriggerEl?: string; // CSS selector for scroll trigger
}

export function FloatingIcons({ className, count = 20, scrollTriggerEl }: FloatingIconsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const iconsRef = useRef<FloatingIcon[]>(generateIcons(count));

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const icons = containerRef.current?.querySelectorAll<HTMLElement>('.floating-icon-parallax');
      if (!icons) return;

      const triggerEl = scrollTriggerEl
        ? document.querySelector(scrollTriggerEl)
        : containerRef.current;

      icons.forEach((el, i) => {
        const icon = iconsRef.current[i];
        if (!icon) return;

        const idleLayer = el.querySelector<HTMLElement>('.floating-icon-idle');
        if (!idleLayer) return;

        // Keep scroll parallax and ambient idle movement on separate elements
        // so their transforms do not overwrite each other.
        gsap.to(el, {
          x: icon.drift.x,
          y: icon.drift.y,
          rotation: icon.rotation + (Math.random() > 0.5 ? 90 : -90),
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: icon.speed,
          },
        });

        // Subtle floating idle animation
        gsap.to(idleLayer, {
          y: `+=${8 + Math.random() * 12}`,
          x: `+=${(Math.random() - 0.5) * 10}`,
          duration: 3 + Math.random() * 4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: Math.random() * 3,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, scrollTriggerEl]);

  return (
    <div
      ref={containerRef}
      className={cn('absolute inset-0 pointer-events-none overflow-hidden', className)}
      aria-hidden="true"
    >
      {iconsRef.current.map((icon, i) => (
        <span
          key={i}
          className="floating-icon-parallax absolute select-none will-change-transform"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            transform: `rotate(${icon.rotation}deg)`,
          }}
        >
          <span
            className="floating-icon-idle block font-mono text-primary/80 will-change-transform"
            style={{ fontSize: `${icon.size}rem`, opacity: icon.opacity }}
          >
            {icon.symbol}
          </span>
        </span>
      ))}
    </div>
  );
}
