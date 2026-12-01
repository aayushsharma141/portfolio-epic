import { useRef } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';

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
  const open = isOpen && Boolean(tool);
  const Icon = tool?.icon;
  const returnFocusRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      {tool && Icon && (
        <DialogContent
          className="!z-[60] w-[90vw] max-w-md border-[hsl(var(--exp-accent)/0.3)] bg-[hsl(var(--exp-surface))] p-6 md:p-8 [&>button]:hidden"
          onOpenAutoFocus={() => { returnFocusRef.current = document.activeElement as HTMLElement; }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
        >
          <DialogTitle className="sr-only">{tool.name}</DialogTitle>
          <DialogClose asChild>
            <motion.button
              type="button"
              className="absolute top-4 right-4 p-2 bg-[hsl(var(--exp-surface2))] border border-[hsl(var(--exp-border))] text-exp-text-secondary hover:text-exp-accent transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </DialogClose>

          <div className="relative w-16 h-16 mx-auto mb-2">
            <div className="absolute inset-0 blur-xl opacity-50" style={{ background: 'linear-gradient(135deg, hsl(var(--exp-accent)), hsl(var(--exp-gold)))' }} />
            <div className="relative w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(var(--exp-purple-dark)), hsl(var(--exp-accent)))' }}>
              <Icon className="w-8 h-8 text-exp-text-primary" />
            </div>
          </div>

          <h3 className="font-exp-serif text-xl md:text-2xl text-exp-text-primary text-center mb-2">
            {tool.name}
          </h3>
          <p className="font-exp-serif text-sm text-exp-text-secondary text-center mb-4">
            {tool.description}
          </p>
          <div className="mt-2 p-4 border border-[hsl(var(--exp-border))]">
            <h4 className="font-exp-mono text-[9px] tracking-[0.2em] uppercase text-exp-accent mb-2">
              How I Use It
            </h4>
            <p className="font-exp-serif text-sm text-exp-text-secondary leading-relaxed">
              {tool.useCase}
            </p>
          </div>
          {tool.link && (
            <motion.a
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 py-3 px-4 text-sm font-exp-sans font-semibold tracking-[0.1em] uppercase text-exp-text-primary border border-[hsl(var(--exp-accent))] hover:bg-[hsl(var(--exp-accent))] hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Learn More</span>
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
        </DialogContent>
      )}
    </Dialog>
  );
}
