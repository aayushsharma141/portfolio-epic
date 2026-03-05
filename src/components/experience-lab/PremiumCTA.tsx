import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Download, ArrowRight } from 'lucide-react';

interface PremiumCTAProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function PremiumCTA({ href, children, variant = 'primary' }: PremiumCTAProps) {
  const isPrimary = variant === 'primary';
  const Icon = isPrimary ? Download : ArrowRight;

  return (
    <Link to={href}>
      <motion.div
        className={cn(
          'relative inline-flex items-center gap-3 px-8 py-4 font-exp-sans text-[11px] font-bold',
          'tracking-[0.15em] uppercase overflow-hidden cursor-pointer transition-all duration-300',
          isPrimary
            ? 'text-white border-none'
            : 'bg-transparent text-exp-text-primary border border-[hsl(var(--exp-border))]'
        )}
        style={isPrimary ? {
          background: 'hsl(var(--exp-accent))',
          clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
        } : undefined}
        whileHover={{
          scale: 1.02,
          y: -2,
          boxShadow: isPrimary
            ? '0 12px 32px hsl(var(--exp-accent) / 0.4)'
            : '0 8px 24px hsl(0 0% 0% / 0.3)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Shimmer effect for primary */}
        {isPrimary && (
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.2), transparent)',
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <span className="relative z-10">{children}</span>
        
        <motion.div
          className="relative z-10"
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <Icon className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </Link>
  );
}
