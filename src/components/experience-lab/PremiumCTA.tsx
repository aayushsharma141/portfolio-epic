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
          'relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-base',
          'overflow-hidden cursor-pointer transition-all duration-300',
          isPrimary
            ? 'bg-gradient-to-r from-exp-purple-dark to-exp-purple-electric text-white border-2 border-transparent'
            : 'bg-transparent text-exp-text-primary border-2 border-white/20 hover:border-exp-cyan/50'
        )}
        whileHover={{ scale: 1.05, boxShadow: isPrimary 
          ? '0 0 40px hsla(189, 94%, 43%, 0.6), 0 0 60px hsla(262, 83%, 58%, 0.4)' 
          : '0 0 30px hsla(189, 94%, 43%, 0.3)'
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Shimmer effect */}
        {isPrimary && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Hover gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-exp-cyan/20 to-exp-lime/20 opacity-0"
          whileHover={{ opacity: 0.2 }}
        />

        {/* Content */}
        <span className="relative z-10">{children}</span>
        
        <motion.div
          className="relative z-10"
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </Link>
  );
}
