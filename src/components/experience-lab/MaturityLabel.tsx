import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sprout, Leaf, TreePine } from 'lucide-react';

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

interface MaturityLabelProps {
  stage: MaturityStage;
  className?: string;
  showOnHover?: boolean;
}

const stages = {
  seedling: {
    icon: Sprout,
    label: 'Seedling',
    color: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    description: 'Early concept in development',
  },
  budding: {
    icon: Leaf,
    label: 'Budding',
    color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    description: 'Growing and being refined',
  },
  evergreen: {
    icon: TreePine,
    label: 'Evergreen',
    color: 'text-exp-cyan bg-exp-cyan/10 border-exp-cyan/30',
    description: 'Proven and established',
  },
};

export function MaturityLabel({ stage, className, showOnHover = false }: MaturityLabelProps) {
  const { icon: Icon, label, color } = stages[stage];

  return (
    <motion.div
      initial={showOnHover ? { opacity: 0, scale: 0.9 } : { opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-1 rounded-full',
        'text-[10px] md:text-xs font-medium',
        'border backdrop-blur-sm',
        color,
        showOnHover && 'group-hover:opacity-100 opacity-0 transition-opacity duration-300',
        className
      )}
    >
      <Icon className="w-3 h-3" />
      <span>{label}</span>
    </motion.div>
  );
}
