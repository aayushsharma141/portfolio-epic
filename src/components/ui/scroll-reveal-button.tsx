import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Download, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonState = 'default' | 'icon' | 'confirmation-icon' | 'confirmation-full';

interface ScrollRevealButtonProps {
  text: string;
  confirmationText?: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  confirmationIcon?: React.ReactNode;
  className?: string;
  variant?: 'download' | 'arrow';
}

/**
 * Premium scroll reveal button with animated text reveal and confirmation states
 * Enhanced with magnetic attraction, multi-layer glow, and shimmer effects
 */
export function ScrollRevealButton({ 
  text, 
  confirmationText = 'Downloaded',
  href, 
  onClick, 
  icon,
  confirmationIcon,
  className,
  variant = 'download'
}: ScrollRevealButtonProps) {
  const [buttonState, setButtonState] = useState<ButtonState>('default');
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  
  // Magnetic effect motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 15 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Magnetic cursor attraction effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return;
      
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );
      
      // Only apply magnetic effect within 100px radius
      if (distance < 100) {
        const pullStrength = 0.15;
        mouseX.set((e.clientX - centerX) * pullStrength);
        mouseY.set((e.clientY - centerY) * pullStrength);
      } else {
        mouseX.set(0);
        mouseY.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleClick = (e: React.MouseEvent) => {
    if (variant === 'download') {
      // Trigger the confirmation sequence
      setButtonState('icon');
      
      // After 800ms, show confirmation icon
      setTimeout(() => setButtonState('confirmation-icon'), 800);
      
      // After 1400ms, show full confirmation
      setTimeout(() => setButtonState('confirmation-full'), 1400);
      
      // After 6400ms, reset to default
      setTimeout(() => setButtonState('default'), 6400);
    }
    
    onClick?.();
  };

  const DefaultIcon = variant === 'download' ? Download : ArrowRight;
  const displayIcon = icon || <DefaultIcon className="size-5" />;
  const ConfirmIcon = confirmationIcon || <Check className="size-5" />;

  const isConfirmation = buttonState === 'confirmation-icon' || buttonState === 'confirmation-full';

  const ButtonContent = () => (
    <motion.div
      ref={buttonRef}
      className={cn(
        "relative overflow-hidden rounded-xl cursor-pointer inline-flex",
        isConfirmation ? "bg-emerald-600" : "bg-muted",
        className
      )}
      style={{ x, y }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={buttonState === 'default' ? { scale: 1.02 } : undefined}
      whileTap={buttonState === 'default' ? { scale: 0.98 } : undefined}
      transition={{ 
        type: "spring",
        bounce: 0.2,
        duration: 0.4
      }}
    >
      {/* Multi-layer glow effect */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        animate={{
          boxShadow: isHovered && !isConfirmation
            ? [
                '0 0 10px hsl(var(--exp-purple-electric) / 0.4), 0 0 25px hsl(var(--exp-purple-lavender) / 0.3)',
                '0 0 15px hsl(var(--exp-purple-electric) / 0.5), 0 0 35px hsl(var(--exp-purple-lavender) / 0.4)',
                '0 0 10px hsl(var(--exp-purple-electric) / 0.4), 0 0 25px hsl(var(--exp-purple-lavender) / 0.3)',
              ]
            : isConfirmation
            ? '0 0 20px hsl(142 76% 36% / 0.5), 0 0 40px hsl(142 76% 36% / 0.3)'
            : '0 0 0px transparent',
        }}
        transition={{
          duration: isHovered ? 1.5 : 0.4,
          repeat: isHovered && !isConfirmation ? Infinity : 0,
          ease: "easeInOut",
        }}
      />

      {/* Shimmer sweep effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
        }}
        animate={{
          backgroundPosition: isHovered && !isConfirmation ? ['200% 0', '-200% 0'] : '200% 0',
        }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
      />

      {/* Main scroll container */}
      <div className="relative h-[54px] overflow-hidden">
        {/* Default View - slides up on click */}
        <motion.div
          className="flex items-center gap-2 px-5 h-[54px]"
          animate={{
            y: buttonState === 'default' ? 0 : -54
          }}
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.8
          }}
        >
          {/* Icon with scale on hover/icon state */}
          <motion.div
            className="text-foreground"
            animate={{ 
              scale: (isHovered && buttonState === 'default') || buttonState === 'icon' ? 1.15 : 1 
            }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
          >
            {displayIcon}
          </motion.div>
          
          {/* Text with scroll reveal effect */}
          <div className="relative overflow-hidden h-6">
            <motion.span
              className="block text-foreground font-medium text-base whitespace-nowrap"
              animate={{ y: isHovered && buttonState === 'default' ? -24 : 0 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
            >
              {text}
            </motion.span>
            <motion.span
              className="absolute top-0 left-0 block text-foreground font-medium text-base whitespace-nowrap"
              animate={{ y: isHovered && buttonState === 'default' ? 0 : 24 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
            >
              {text}
            </motion.span>
          </div>
        </motion.div>

        {/* Confirmation View - slides in from below */}
        <motion.div
          className="absolute top-0 left-0 flex items-center gap-2 px-5 h-[54px]"
          initial={{ y: 54 }}
          animate={{
            y: isConfirmation ? 0 : 54,
            scale: buttonState === 'confirmation-icon' ? [1, 1.1, 1] : 1,
          }}
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.6
          }}
        >
          {/* Confirmation icon */}
          <motion.div
            className="text-white"
            animate={{ 
              scale: buttonState === 'confirmation-icon' ? 1.2 : 1 
            }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          >
            {ConfirmIcon}
          </motion.div>
          
          {/* Confirmation text - expands on confirmation-full */}
          <AnimatePresence>
            {buttonState === 'confirmation-full' && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.4, ease: [0.44, 0, 0.56, 1] }}
                className="text-white font-medium text-base whitespace-nowrap overflow-hidden"
              >
                {confirmationText}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} download onClick={handleClick} className="inline-block">
        <ButtonContent />
      </a>
    );
  }

  return (
    <button onClick={handleClick} type="button" className="inline-block">
      <ButtonContent />
    </button>
  );
}

/**
 * Gradient scroll reveal button variant with shine effect
 */
export function ScrollRevealButtonGradient({ 
  text, 
  href, 
  onClick, 
  icon,
  className 
}: Omit<ScrollRevealButtonProps, 'confirmationText' | 'confirmationIcon' | 'variant'>) {
  const [isHovered, setIsHovered] = useState(false);

  const ButtonContent = () => (
    <motion.div
      className={cn(
        "relative overflow-hidden px-8 py-4 rounded-full",
        "bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%]",
        "cursor-pointer",
        className
      )}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ backgroundPosition: "0% 50%" }}
      animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
      transition={{ 
        backgroundPosition: { duration: 3, repeat: Infinity, ease: "linear" },
        scale: { duration: 0.2 }
      }}
    >
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          opacity: isHovered ? 1 : 0,
        }}
        animate={{ x: isHovered ? '100%' : '-100%' }}
        transition={{ duration: 0.6 }}
      />

      {/* Content container with scroll reveal */}
      <div className="relative flex items-center justify-center gap-3">
        {/* Text with vertical scroll reveal effect */}
        <div className="relative overflow-hidden h-6">
          <motion.span
            className="block text-primary-foreground font-semibold"
            animate={{ y: isHovered ? -24 : 0 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 block text-primary-foreground font-semibold"
            animate={{ y: isHovered ? 0 : 24 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
          >
            {text}
          </motion.span>
        </div>

        {/* Icon with slide animation */}
        <motion.div
          animate={{ x: isHovered ? 4 : 0 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
        >
          {icon || <ArrowRight className="size-5 text-primary-foreground" />}
        </motion.div>
      </div>

      {/* Glow effect */}
      <motion.div 
        className="absolute inset-0 rounded-full blur-xl bg-primary"
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} download onClick={onClick} className="inline-block">
        <ButtonContent />
      </a>
    );
  }

  return (
    <button onClick={onClick} type="button" className="inline-block">
      <ButtonContent />
    </button>
  );
}
