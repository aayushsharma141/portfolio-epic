import { useState, forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  label: string;
}

export const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ label, className, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    return (
      <div className="relative">
        <motion.label
          animate={{
            y: isFocused || hasValue ? -24 : 0,
            scale: isFocused || hasValue ? 0.85 : 1,
            color: isFocused ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
          }}
          transition={{ duration: 0.2 }}
          className="absolute left-4 top-1/2 -translate-y-1/2 origin-left pointer-events-none font-medium"
        >
          {label}
        </motion.label>
        <input
          ref={ref}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value.length > 0);
          }}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
          className={cn(
            'w-full px-4 py-3 pt-4 rounded-xl bg-card border border-border outline-none transition-all duration-200 text-foreground',
            'focus:border-primary focus:ring-2 focus:ring-primary/20',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

AnimatedInput.displayName = 'AnimatedInput';

interface AnimatedTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  label: string;
}

export const AnimatedTextarea = forwardRef<HTMLTextAreaElement, AnimatedTextareaProps>(
  ({ label, className, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    return (
      <div className="relative">
        <motion.label
          animate={{
            y: isFocused || hasValue ? -32 : 0,
            scale: isFocused || hasValue ? 0.85 : 1,
            color: isFocused ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
          }}
          transition={{ duration: 0.2 }}
          className="absolute left-4 top-4 origin-left pointer-events-none font-medium"
        >
          {label}
        </motion.label>
        <textarea
          ref={ref}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value.length > 0);
          }}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
          className={cn(
            'w-full px-4 py-3 pt-6 rounded-xl bg-card border border-border outline-none transition-all duration-200 text-foreground resize-none',
            'focus:border-primary focus:ring-2 focus:ring-primary/20',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

AnimatedTextarea.displayName = 'AnimatedTextarea';