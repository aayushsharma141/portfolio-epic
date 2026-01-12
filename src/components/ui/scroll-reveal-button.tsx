import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
 * Inspired by Framer's Scroll Reveal Button component
 */
export function ScrollRevealButton({ 
  text, 
  confirmationText = 'Downloaded',
  href, 
  onClick, 
  icon,
  confirmationIcon,
  className,
  variant = 'arrow'
}: ScrollRevealButtonProps) {
  const [buttonState, setButtonState] = useState<ButtonState>('default');

  const handleClick = () => {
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
  const ConfirmIcon = confirmationIcon || <Check className="size-5" />;

  const ButtonContent = () => (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl cursor-pointer group",
        buttonState === 'default' || buttonState === 'icon' 
          ? "bg-muted" 
          : "bg-emerald-600",
        className
      )}
      whileHover={buttonState === 'default' ? { scale: 1.02 } : undefined}
      whileTap={buttonState === 'default' ? { scale: 0.98 } : undefined}
      animate={{
        backgroundColor: buttonState === 'confirmation-icon' || buttonState === 'confirmation-full' 
          ? 'rgb(22, 163, 74)' // emerald-600
          : 'hsl(var(--muted))'
      }}
      transition={{ 
        type: "spring",
        bounce: 0.2,
        duration: 0.4
      }}
    >
      {/* Scroll View - Contains animated content that slides */}
      <div className="flex flex-col items-center justify-end h-[54px] overflow-hidden">
        <motion.div
          className="flex items-center gap-2 px-5 py-3"
          animate={{
            y: buttonState === 'default' ? 0 : -54
          }}
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: buttonState === 'icon' ? 0.8 : 0.4
          }}
        >
          {/* Default state content */}
          <AnimatePresence mode="wait">
            {(buttonState === 'default' || buttonState === 'icon') && (
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  animate={{ 
                    scale: buttonState === 'icon' ? 1.2 : 1 
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                >
                  {icon || <DefaultIcon className="size-5 text-foreground" />}
                </motion.div>
                <AnimatePresence>
                  {buttonState === 'default' && (
                    <motion.span
                      initial={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-foreground font-medium text-base whitespace-nowrap overflow-hidden"
                    >
                      {text}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Confirmation state content */}
        <motion.div
          className="absolute flex items-center gap-2 px-5 py-3"
          initial={{ y: 54 }}
          animate={{
            y: buttonState === 'confirmation-icon' || buttonState === 'confirmation-full' ? 0 : 54
          }}
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.6
          }}
        >
          <motion.div
            animate={{ 
              scale: buttonState === 'confirmation-icon' ? 1.2 : 1 
            }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            className="text-white"
          >
            {ConfirmIcon}
          </motion.div>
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

      {/* Hover text reveal effect for default state */}
      {buttonState === 'default' && (
        <motion.div 
          className="absolute inset-0 flex items-center justify-center gap-2 px-5 opacity-0 group-hover:opacity-100 bg-muted"
          initial={{ y: '100%' }}
          whileHover={{ y: 0 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        >
          {icon || <DefaultIcon className="size-5 text-foreground" />}
          <span className="text-foreground font-medium text-base">{text}</span>
        </motion.div>
      )}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} download onClick={handleClick}>
        <ButtonContent />
      </a>
    );
  }

  return (
    <button onClick={handleClick} type="button">
      <ButtonContent />
    </button>
  );
}

/**
 * Simple scroll reveal button variant - just the text slide effect on hover
 */
export function ScrollRevealButtonSimple({ 
  text, 
  href, 
  onClick, 
  icon,
  className 
}: Omit<ScrollRevealButtonProps, 'confirmationText' | 'confirmationIcon' | 'variant'>) {
  const ButtonContent = () => (
    <motion.div
      className={cn(
        "relative overflow-hidden px-8 py-4 rounded-full",
        "bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%]",
        "cursor-pointer group",
        className
      )}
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
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
        }}
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />

      {/* Content container with scroll reveal */}
      <div className="relative flex items-center justify-center gap-3">
        {/* Text with vertical scroll reveal effect */}
        <div className="relative overflow-hidden h-6">
          <motion.span
            className="block text-primary-foreground font-semibold"
            initial={{ y: 0 }}
            whileHover={{ y: -24 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 block text-primary-foreground font-semibold"
            initial={{ y: 24 }}
            whileHover={{ y: 0 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
          >
            {text}
          </motion.span>
        </div>

        {/* Icon with slide animation */}
        <motion.div
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
        >
          {icon || <ArrowRight className="size-5 text-primary-foreground" />}
        </motion.div>
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-xl bg-primary" />
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} download onClick={onClick}>
        <ButtonContent />
      </a>
    );
  }

  return (
    <button onClick={onClick} type="button">
      <ButtonContent />
    </button>
  );
}
