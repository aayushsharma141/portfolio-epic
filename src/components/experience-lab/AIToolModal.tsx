import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface AIToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  tool: {
    name: string;
    description: string;
    icon: LucideIcon;
    useCase: string;
    link?: string;
  } | null;
}

export function AIToolModal({ isOpen, onClose, tool }: AIToolModalProps) {
  if (!tool) return null;

  const Icon = tool.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
              'w-[90vw] max-w-md',
              'exp-glass-card p-6 md:p-8',
              'border border-exp-cyan/30'
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              className={cn(
                'absolute top-4 right-4 p-2 rounded-lg',
                'bg-white/10 border border-white/20',
                'hover:bg-red-500/20 hover:border-red-500/50',
                'text-exp-text-secondary hover:text-red-400',
                'transition-colors duration-300'
              )}
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </motion.button>

            {/* Icon with glow */}
            <div className="relative w-16 h-16 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-exp-purple-electric to-exp-cyan rounded-2xl blur-xl opacity-50" />
              <div className="relative w-full h-full bg-gradient-to-br from-exp-purple-dark to-exp-purple-electric rounded-2xl flex items-center justify-center">
                <Icon className="w-8 h-8 text-exp-cyan" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-xl md:text-2xl font-serif text-exp-text-primary text-center mb-2">
              {tool.name}
            </h3>
            
            <p className="text-exp-text-secondary text-sm text-center mb-4">
              {tool.description}
            </p>

            <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
              <h4 className="text-exp-cyan text-xs uppercase tracking-wider mb-2">
                How I Use It
              </h4>
              <p className="text-exp-text-secondary text-sm leading-relaxed">
                {tool.useCase}
              </p>
            </div>

            {/* Link */}
            {tool.link && (
              <motion.a
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'mt-6 flex items-center justify-center gap-2 py-3 px-4 rounded-lg',
                  'bg-gradient-to-r from-exp-purple-dark to-exp-purple-electric',
                  'text-white text-sm font-medium',
                  'hover:shadow-lg hover:shadow-exp-purple-electric/30',
                  'transition-all duration-300'
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Learn More</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
