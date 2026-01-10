import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface KeyboardHintProps {
  show: boolean;
  onDismiss: () => void;
}

/**
 * Keyboard navigation hint that appears on homepage
 * Shows arrow key instructions for section navigation
 */
export function KeyboardHint({ show, onDismiss }: KeyboardHintProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 right-6 z-40 hidden md:block"
        >
          <motion.button
            onClick={onDismiss}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 px-4 py-3 bg-card/90 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg group hover:border-primary/30 transition-colors"
          >
            {/* Arrow keys visual */}
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{ y: [-1, 1, -1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="p-1 bg-secondary rounded border border-border/50"
              >
                <ArrowUp className="size-3 text-muted-foreground" />
              </motion.div>
              <motion.div
                animate={{ y: [1, -1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="p-1 bg-secondary rounded border border-border/50"
              >
                <ArrowDown className="size-3 text-muted-foreground" />
              </motion.div>
            </div>

            {/* Text */}
            <div className="text-left">
              <p className="text-xs font-medium text-foreground">Navigate sections</p>
              <p className="text-[10px] text-muted-foreground">Use arrow keys</p>
            </div>

            {/* Dismiss hint */}
            <span className="text-[10px] text-muted-foreground/50 ml-2">Click to dismiss</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
