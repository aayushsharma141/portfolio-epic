import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScrollRevealButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * Premium scroll reveal button with animated text and gradient effects
 */
export function ScrollRevealButton({ 
  text, 
  href, 
  onClick, 
  icon,
  className 
}: ScrollRevealButtonProps) {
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

      {/* Content container */}
      <div className="relative flex items-center justify-center gap-3">
        {/* Text with reveal effect */}
        <div className="relative overflow-hidden h-6">
          <motion.span
            className="block text-primary-foreground font-semibold"
            initial={{ y: 0 }}
            whileHover={{ y: -24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 block text-primary-foreground font-semibold"
            initial={{ y: 24 }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {text}
          </motion.span>
        </div>

        {/* Icon with animation */}
        <motion.div
          initial={{ x: 0, opacity: 1 }}
          whileHover={{ x: 4, opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
