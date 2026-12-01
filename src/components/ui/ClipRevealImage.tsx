import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface ClipRevealImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Overlay gradient from bottom */
  gradient?: boolean;
  children?: React.ReactNode;
}

/**
 * GSAP-driven circular clip-path reveal that expands from center on scroll.
 * The image starts clipped to a small circle and expands to full view.
 */
export function ClipRevealImage({ src, alt, className, gradient = true, children }: ClipRevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'circle(8% at 50% 50%)', scale: 1.15 },
        {
          clipPath: 'circle(150% at 50% 50%)',
          scale: 1,
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 0.6,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden rounded-2xl', className)}
      style={prefersReducedMotion ? undefined : { clipPath: 'circle(8% at 50% 50%)' }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
      )}
      {children}
    </div>
  );
}
