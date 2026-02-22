import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SVG morphing wave section divider.
 * Two overlapping wave paths that morph between shapes on scroll.
 */
export function MorphDivider() {
  const svgRef = useRef<SVGSVGElement>(null);

  const wave1Start = 'M0,20 C200,5 400,35 600,20 C800,5 1000,30 1200,20 L1200,40 L0,40 Z';
  const wave1End   = 'M0,25 C200,35 400,10 600,25 C800,40 1000,15 1200,25 L1200,40 L0,40 Z';
  const wave2Start = 'M0,25 C150,35 350,15 600,25 C850,35 1050,10 1200,25 L1200,40 L0,40 Z';
  const wave2End   = 'M0,20 C150,10 350,30 600,20 C850,10 1050,35 1200,20 L1200,40 L0,40 Z';

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll('path');
    if (paths.length < 2) return;

    const ctx = gsap.context(() => {
      // Morph wave 1
      gsap.to(paths[0], {
        attr: { d: wave1End },
        ease: 'none',
        scrollTrigger: {
          trigger: svg,
          start: 'top 90%',
          end: 'bottom 10%',
          scrub: 2,
        },
      });

      // Morph wave 2 (counter-phase)
      gsap.to(paths[1], {
        attr: { d: wave2End },
        ease: 'none',
        scrollTrigger: {
          trigger: svg,
          start: 'top 90%',
          end: 'bottom 10%',
          scrub: 2,
        },
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className="w-full h-6 my-4 opacity-30"
      aria-hidden="true"
    >
      <path
        d={wave1Start}
        fill="url(#morphGrad1)"
      />
      <path
        d={wave2Start}
        fill="url(#morphGrad2)"
      />
      <defs>
        <linearGradient id="morphGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(262, 83%, 58%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(262, 83%, 58%)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="hsl(189, 94%, 43%)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="morphGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(189, 94%, 43%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(189, 94%, 43%)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="hsl(262, 83%, 58%)" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
