import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

interface MaturityLabelProps {
  stage: MaturityStage;
  className?: string;
  showOnHover?: boolean;
}

const stages = {
  seedling: {
    label: 'Seedling',
    color: 'text-amber-400 border-amber-400/30',
  },
  budding: {
    label: 'Budding',
    color: 'text-emerald-400 border-emerald-400/30',
  },
  evergreen: {
    label: 'Evergreen',
    color: 'text-exp-accent border-[hsl(var(--exp-accent)/0.3)]',
  },
};

export function MaturityLabel({ stage, className, showOnHover = false }: MaturityLabelProps) {
  const { label, color } = stages[stage];

  return (
    <motion.div
      initial={showOnHover ? { opacity: 0, scale: 0.9 } : { opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5',
        'font-exp-mono text-[8px] tracking-[0.15em] uppercase',
        'border',
        color,
        showOnHover && 'group-hover:opacity-100 opacity-0 transition-opacity duration-300',
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      <span>{label}</span>
    </motion.div>
  );
}
