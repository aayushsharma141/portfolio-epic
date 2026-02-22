import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LiquidButtonProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

/**
 * Liquid morphing submit button with SVG blob background.
 * On hover the blob subtly morphs, on click it pulses.
 */
export function LiquidButton({
  children,
  className,
  disabled,
  loading,
  type = 'button',
  onClick,
}: LiquidButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const blobPath1 =
    'M44.5,-55.2C57.1,-45.6,66.5,-31.2,70.1,-15.4C73.7,0.4,71.5,17.6,63.5,30.8C55.5,44,41.8,53.2,27,58.3C12.2,63.4,-3.6,64.4,-19.2,60.4C-34.8,56.4,-50.1,47.3,-59.4,34C-68.7,20.7,-72,3.2,-68.2,-12.4C-64.4,-28,-53.4,-41.7,-40.2,-51.2C-27,-60.7,-13.5,-66,1.4,-67.7C16.3,-69.4,31.9,-64.8,44.5,-55.2Z';
  const blobPath2 =
    'M40.8,-50.1C53.9,-42.5,66.5,-31.4,71.2,-17.2C75.9,-3,72.7,14.3,64.1,27.4C55.5,40.5,41.5,49.4,26.6,55.1C11.7,60.8,-4.1,63.3,-19.5,59.8C-34.9,56.3,-49.9,46.8,-58.6,33.2C-67.3,19.6,-69.7,1.9,-65.6,-13.4C-61.5,-28.7,-50.9,-41.6,-38.3,-49.4C-25.7,-57.2,-12.9,-59.8,0.8,-60.8C14.5,-61.8,27.7,-57.7,40.8,-50.1Z';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'relative w-full py-4 px-8 text-base font-medium tracking-wide text-primary-foreground rounded-xl overflow-hidden',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'transition-shadow duration-300',
        isHovered && 'shadow-[0_0_30px_hsl(var(--primary)/0.3)]',
        className
      )}
    >
      {/* Animated blob background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="-80 -80 160 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d={isHovered ? blobPath2 : blobPath1}
          fill="hsl(var(--primary))"
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{ transformOrigin: 'center' }}
        />
      </svg>

      {/* Shimmer sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={isHovered ? { x: ['−100%', '100%'] } : {}}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ opacity: isHovered ? 1 : 0 }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Sending...
          </>
        ) : (
          children
        )}
      </span>
    </motion.button>
  );
}
