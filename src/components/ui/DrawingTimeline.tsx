import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface DrawingTimelineProps {
  /** Number of items to connect */
  itemCount: number;
  /** CSS class for container */
  className?: string;
}

/**
 * SVG self-drawing vertical connector line for timeline items.
 * Uses stroke-dashoffset animation triggered by scroll.
 */
export function DrawingTimeline({ itemCount, className }: DrawingTimelineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const svg = svgRef.current;
    if (!svg) return;

    const path = svg.querySelector<SVGPathElement>('.timeline-path');
    const dots = svg.querySelectorAll<SVGCircleElement>('.timeline-dot');
    if (!path) return;

    const pathLength = path.getTotalLength();

    const ctx = gsap.context(() => {
      // Set up the path for drawing
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      gsap.set(dots, { scale: 0, transformOrigin: 'center center' });

      // Draw the line on scroll
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: svg,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: 1,
        },
      });

      // Pop in each dot as scroll passes them
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          scale: 1,
          duration: 0.4,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: svg,
            start: () => `top+=${(i / Math.max(itemCount - 1, 1)) * 80}% 70%`,
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, svg);

    return () => ctx.revert();
  }, [itemCount, prefersReducedMotion]);

  // Build the SVG path and dots
  const height = 100; // viewBox percentage
  const dotPositions = Array.from({ length: itemCount }, (_, i) =>
    itemCount > 1 ? (i / (itemCount - 1)) * height : height / 2
  );

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={`0 0 20 ${height}`}
      preserveAspectRatio="none"
      style={{ width: '20px', height: '100%', position: 'absolute', left: 0, top: 0 }}
    >
      {/* Glow filter */}
      <defs>
        <filter id="timeline-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main path */}
      <path
        className="timeline-path"
        d={`M 10 0 L 10 ${height}`}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        strokeLinecap="round"
        filter="url(#timeline-glow)"
      />

      {/* Dots at each item */}
      {dotPositions.map((y, i) => (
        <circle
          key={i}
          className="timeline-dot"
          cx="10"
          cy={y}
          r="4"
          fill="hsl(var(--primary))"
          stroke="hsl(var(--background))"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
