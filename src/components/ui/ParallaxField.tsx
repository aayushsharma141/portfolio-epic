import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

interface FloatingShape {
  /** Shape type */
  type: 'circle' | 'ring' | 'diamond' | 'line' | 'dot-grid';
  /** Size in px */
  size: number;
  /** Position from left (%) */
  x: number;
  /** Position from top (%) */
  y: number;
  /** Parallax speed multiplier (higher = faster drift) */
  speed: number;
  /** Opacity 0-1 */
  opacity: number;
  /** Optional rotation range [start, end] */
  rotation?: [number, number];
  /** Color token or raw HSL */
  color?: string;
}

const defaultShapes: FloatingShape[] = [
  { type: 'ring', size: 140, x: 85, y: 15, speed: 0.4, opacity: 0.08, rotation: [0, 45], color: 'hsl(var(--brand-sky))' },
  { type: 'circle', size: 8, x: 10, y: 25, speed: 0.6, opacity: 0.15, color: 'hsl(var(--brand-sky))' },
  { type: 'diamond', size: 20, x: 75, y: 70, speed: 0.8, opacity: 0.06, rotation: [0, 90], color: 'hsl(var(--exp-cyan))' },
  { type: 'line', size: 80, x: 15, y: 60, speed: 0.3, opacity: 0.05, rotation: [-15, 15], color: 'hsl(var(--brand-sky) / 0.5)' },
  { type: 'circle', size: 5, x: 90, y: 80, speed: 1.0, opacity: 0.12, color: 'hsl(var(--exp-purple-electric))' },
  { type: 'ring', size: 60, x: 5, y: 85, speed: 0.5, opacity: 0.06, rotation: [0, -30], color: 'hsl(var(--exp-purple-lavender))' },
  { type: 'circle', size: 4, x: 50, y: 10, speed: 0.9, opacity: 0.1, color: 'hsl(var(--brand-sky))' },
  { type: 'diamond', size: 14, x: 30, y: 45, speed: 0.7, opacity: 0.05, rotation: [45, 135], color: 'hsl(var(--brand-sky) / 0.4)' },
  { type: 'circle', size: 6, x: 65, y: 35, speed: 0.55, opacity: 0.1, color: 'hsl(var(--exp-cyan) / 0.6)' },
];

interface ParallaxFieldProps {
  /** Custom shapes array */
  shapes?: FloatingShape[];
  /** Additional className */
  className?: string;
  /** Total scroll range for parallax mapping */
  scrollRange?: number;
}

/**
 * Parallax floating geometry field.
 * Each shape drifts at a different speed relative to scroll,
 * creating a layered depth illusion.
 */
export function ParallaxField({
  shapes = defaultShapes,
  className,
  scrollRange = 600,
}: ParallaxFieldProps) {
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn('absolute inset-0 pointer-events-none overflow-hidden', className)}>
      {shapes.map((shape, i) => (
        <ParallaxShape key={i} shape={shape} scrollY={scrollY} scrollRange={scrollRange} reducedMotion={prefersReducedMotion} />
      ))}
    </div>
  );
}

function ParallaxShape({
  shape,
  scrollY,
  scrollRange,
  reducedMotion,
}: {
  shape: FloatingShape;
  scrollY: ReturnType<typeof useScroll>['scrollY'];
  scrollRange: number;
  reducedMotion: boolean;
}) {
  const y = useTransform(scrollY, [0, scrollRange], [0, shape.speed * 120]);
  const rotate = useTransform(
    scrollY,
    [0, scrollRange],
    shape.rotation ?? [0, 0],
  );

  const shapeStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${shape.x}%`,
    top: `${shape.y}%`,
    opacity: shape.opacity,
    willChange: 'transform',
  };

  const renderShape = () => {
    const color = shape.color || 'hsl(var(--brand-sky))';

    switch (shape.type) {
      case 'circle':
        return (
          <div
            style={{
              width: shape.size,
              height: shape.size,
              borderRadius: '50%',
              background: color,
            }}
          />
        );
      case 'ring':
        return (
          <div
            style={{
              width: shape.size,
              height: shape.size,
              borderRadius: '50%',
              border: `1px solid ${color}`,
            }}
          />
        );
      case 'diamond':
        return (
          <div
            style={{
              width: shape.size,
              height: shape.size,
              background: color,
              transform: 'rotate(45deg)',
            }}
          />
        );
      case 'line':
        return (
          <div
            style={{
              width: shape.size,
              height: 1,
              background: color,
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div style={{ y: reducedMotion ? 0 : y, rotate: reducedMotion ? 0 : rotate, ...shapeStyle }}>
      {renderShape()}
    </motion.div>
  );
}
