import { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface KineticTextProps {
  /** The text to animate */
  text: string;
  /** HTML tag to render */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  /** Additional className */
  className?: string;
  /** Animation variant */
  variant?: 'chars' | 'words' | 'lines';
  /** Stagger delay between elements (seconds) */
  stagger?: number;
  /** Overall animation delay (seconds) */
  delay?: number;
  /** Use ScrollTrigger to trigger on scroll */
  scrollTrigger?: boolean;
  /** Starting y offset */
  fromY?: number;
  /** Starting rotation (degrees) */
  fromRotation?: number;
  /** Duration per character/word */
  duration?: number;
  /** Easing function */
  ease?: string;
}

/**
 * GSAP-powered kinetic typography component.
 * Splits text into individual characters or words and staggers their entrance
 * with configurable motion parameters (y, rotation, opacity, scale).
 */
export function KineticText({
  text,
  as: Tag = 'h1',
  className,
  variant = 'chars',
  stagger = 0.03,
  delay = 0,
  scrollTrigger = false,
  fromY = 60,
  fromRotation = 5,
  duration = 0.8,
  ease = 'power3.out',
}: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  // Split text into elements based on variant
  const elements = useMemo(() => {
    if (variant === 'chars') {
      return text.split('').map((char, i) => ({
        char: char === ' ' ? '\u00A0' : char,
        key: `${char}-${i}`,
      }));
    }
    if (variant === 'words') {
      return text.split(' ').map((word, i) => ({
        char: word,
        key: `${word}-${i}`,
      }));
    }
    // 'lines' — treat whole text as single block
    return [{ char: text, key: 'line-0' }];
  }, [text, variant]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasAnimated.current) return;

    const spans = container.querySelectorAll<HTMLSpanElement>('.kinetic-char');
    if (!spans.length) return;

    const tl = gsap.timeline({
      delay,
      ...(scrollTrigger
        ? {
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        : {}),
    });

    tl.fromTo(
      spans,
      {
        y: fromY,
        rotateX: fromRotation,
        opacity: 0,
        scale: 0.95,
      },
      {
        y: 0,
        rotateX: 0,
        opacity: 1,
        scale: 1,
        duration,
        ease,
        stagger,
      }
    );

    hasAnimated.current = true;

    return () => {
      tl.kill();
    };
  }, [delay, duration, ease, fromRotation, fromY, scrollTrigger, stagger]);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={cn('overflow-hidden', className)}
      style={{ perspective: '600px' }}
    >
      {elements.map(({ char, key }, i) => (
        <span key={key} className="inline-block">
          <span
            className="kinetic-char inline-block will-change-transform"
            style={{ opacity: 0 }}
          >
            {char}
          </span>
          {variant === 'words' && i < elements.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
}
