import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { Crown, Briefcase, Gem } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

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
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 10, y: y * 10 });
  };

  // GSAP entrance
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>('.client-card');

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      );

      gsap.fromTo(
        cards,
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 exp-glass-card p-4 md:p-6"
      style={{ opacity: 0 }}
    >
      <h3 className="text-xs md:text-sm uppercase tracking-wider text-exp-text-secondary mb-4">
        👥 Psychographic Client Profiles
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {profiles.map((profile) => {
          const Icon = profile.icon;
          const isHovered = hoveredId === profile.id;

          return (
            <div
              key={profile.id}
              className={cn(
                'client-card relative rounded-xl p-4 cursor-pointer overflow-hidden',
                'border border-white/10',
                // Glassmorphism treatment
                'backdrop-blur-lg bg-white/[0.03]',
                'transition-all duration-300',
                isHovered && 'border-white/30 shadow-lg shadow-purple-500/10'
              )}
              style={{
                opacity: 0,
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
              {/* Floating glass orb parallax behind card */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 rounded-full pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${profile.accent.includes('amber') ? 'hsl(38 92% 50% / 0.12)' : profile.accent.includes('cyan') ? 'hsl(189 94% 43% / 0.12)' : 'hsl(262 83% 58% / 0.12)'}, transparent)`,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
                animate={{
                  x: isHovered ? mousePos.x * 2 : 0,
                  y: isHovered ? mousePos.y * 2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
              />

              {/* Glassmorphism inner glow */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none opacity-20"
                style={{
                  background: `radial-gradient(ellipse at 30% 20%, ${profile.accent.includes('amber') ? 'hsl(38 92% 50% / 0.2)' : profile.accent.includes('cyan') ? 'hsl(189 94% 43% / 0.2)' : 'hsl(262 83% 58% / 0.2)'}, transparent 70%)`,
                }}
              />

              <Icon className={cn('w-6 h-6 md:w-8 md:h-8 mb-3 relative z-10', profile.accent)} />

              <h4 className="text-exp-text-primary font-semibold text-sm md:text-base mb-1 relative z-10">
                {profile.name}
              </h4>

              <div className={cn(
                'inline-block px-2 py-0.5 rounded-full text-[10px] md:text-xs font-medium mb-3 relative z-10',
                'bg-white/10 border border-white/20',
                profile.accent
              )}>
                {profile.driver}
              </div>

              <motion.div
                initial={false}
                animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden relative z-10"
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

              <motion.p
                className="text-[10px] text-exp-text-secondary/50 mt-2 italic relative z-10"
                animate={{ opacity: isHovered ? 0 : 1 }}
              >
                Hover to reveal traits
              </motion.p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
