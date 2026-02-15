import { useEffect, useRef, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollTriggerOptions {
  /** Animation start position (e.g. 'top 80%') */
  start?: string;
  /** Animation end position (e.g. 'bottom 20%') */
  end?: string;
  /** Scrub animation to scroll position */
  scrub?: boolean | number;
  /** Pin the element during scroll */
  pin?: boolean;
  /** Show debug markers */
  markers?: boolean;
  /** Toggle actions: onEnter onLeave onEnterBack onLeaveBack */
  toggleActions?: string;
}

/**
 * Hook to create a GSAP ScrollTrigger animation on a ref element.
 * Returns a ref to attach to the target element.
 *
 * @param animation - Callback receiving (element, scrollTrigger) to build GSAP timelines
 * @param options - ScrollTrigger configuration
 * @param deps - Dependency array for re-creating the trigger
 */
export function useGSAPScrollTrigger<T extends HTMLElement = HTMLDivElement>(
  animation: (el: T, st: ScrollTrigger) => gsap.core.Timeline | gsap.core.Tween | void,
  options: ScrollTriggerOptions = {},
  deps: unknown[] = []
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: options.start ?? 'top 80%',
      end: options.end ?? 'bottom 20%',
      scrub: options.scrub ?? false,
      pin: options.pin ?? false,
      markers: options.markers ?? false,
      toggleActions: options.toggleActions ?? 'play none none reverse',
    });

    animation(el, trigger);

    return () => {
      trigger.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
