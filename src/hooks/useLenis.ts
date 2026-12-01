import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

/** Loads the optional smooth-scroll library after the app shell mounts. */
export function useLenis() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let cancelled = false;
    let lenis: import('lenis').default | null = null;
    const tickerCallback = (time: number) => lenis?.raf(time * 1000);

    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
        infinite: false,
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }).catch((error: unknown) => {
      if (!cancelled) console.error('Could not initialize smooth scrolling:', error);
    });

    return () => {
      cancelled = true;
      gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
      lenis = null;
    };
  }, [prefersReducedMotion]);
}
