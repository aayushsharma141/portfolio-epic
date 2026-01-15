import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Crown, Briefcase, Gem } from 'lucide-react';

interface ClientProfile {
  id: string;
  name: string;
  driver: string;
  traits: string[];
  icon: typeof Crown;
  accent: string;
  bgGradient: string;
}

const profiles: ClientProfile[] = [
  {
    id: 'legacy',
    name: 'The Legacy Client',
    driver: 'Trust & History',
    traits: ['Values long-term relationships', 'Referral-driven decisions', 'Brand loyalty over price'],
    icon: Crown,
    accent: 'text-amber-400',
    bgGradient: 'from-amber-900/30 to-amber-700/10',
  },
  {
    id: 'corporate',
    name: 'The Corporate Global',
    driver: 'Efficiency & ROI',
    traits: ['Data-driven decisions', 'Process-oriented', 'Scale-focused thinking'],
    icon: Briefcase,
    accent: 'text-exp-cyan',
    bgGradient: 'from-cyan-900/30 to-cyan-700/10',
  },
  {
    id: 'newmoney',
    name: 'The New Money',
    driver: 'Social Signaling',
    traits: ['Status-conscious choices', 'Trend-aware spending', 'Experience over assets'],
    icon: Gem,
    accent: 'text-exp-purple-lavender',
    bgGradient: 'from-purple-900/30 to-purple-700/10',
  },
];

export function ClientProfiles() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 10, y: y * 10 });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 exp-glass-card p-4 md:p-6"
    >
      <h3 className="text-xs md:text-sm uppercase tracking-wider text-exp-text-secondary mb-4">
        👥 Psychographic Client Profiles
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {profiles.map((profile, index) => {
          const Icon = profile.icon;
          const isHovered = hoveredId === profile.id;

          return (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className={cn(
                'relative rounded-xl p-4 cursor-pointer overflow-hidden',
                'border border-white/10 backdrop-blur-sm',
                'transition-all duration-300',
                `bg-gradient-to-br ${profile.bgGradient}`,
                isHovered && 'border-white/30 shadow-lg'
              )}
              style={{
                transform: isHovered
                  ? `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg) scale(1.02)`
                  : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)',
              }}
              onMouseEnter={() => setHoveredId(profile.id)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                setHoveredId(null);
                setMousePos({ x: 0, y: 0 });
              }}
            >
              {/* Icon */}
              <Icon className={cn('w-6 h-6 md:w-8 md:h-8 mb-3', profile.accent)} />

              {/* Name */}
              <h4 className="text-exp-text-primary font-semibold text-sm md:text-base mb-1">
                {profile.name}
              </h4>

              {/* Driver badge */}
              <div className={cn(
                'inline-block px-2 py-0.5 rounded-full text-[10px] md:text-xs font-medium mb-3',
                'bg-white/10 border border-white/20',
                profile.accent
              )}>
                {profile.driver}
              </div>

              {/* Traits - revealed on hover */}
              <motion.div
                initial={false}
                animate={{ 
                  height: isHovered ? 'auto' : 0,
                  opacity: isHovered ? 1 : 0 
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="space-y-1 text-[10px] md:text-xs text-exp-text-secondary">
                  {profile.traits.map((trait, i) => (
                    <motion.li
                      key={i}
                      initial={{ x: -10, opacity: 0 }}
                      animate={isHovered ? { x: 0, opacity: 1 } : {}}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className={cn('w-1 h-1 rounded-full', profile.accent.replace('text-', 'bg-'))} />
                      {trait}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Hover instruction */}
              <motion.p
                className="text-[10px] text-exp-text-secondary/50 mt-2 italic"
                animate={{ opacity: isHovered ? 0 : 1 }}
              >
                Hover to reveal traits
              </motion.p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
