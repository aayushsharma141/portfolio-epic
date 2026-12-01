import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { Crown, Briefcase, Gem } from 'lucide-react';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface ClientProfile {
  id: string;
  name: string;
  driver: string;
  traits: string[];
  icon: typeof Crown;
  accentColor: string;
}

const profiles: ClientProfile[] = [
  {
    id: 'legacy',
    name: 'The Legacy Client',
    driver: 'Trust & History',
    traits: ['Values long-term relationships', 'Referral-driven decisions', 'Brand loyalty over price'],
    icon: Crown,
    accentColor: 'hsl(var(--exp-gold))',
  },
  {
    id: 'corporate',
    name: 'The Corporate Global',
    driver: 'Efficiency & ROI',
    traits: ['Data-driven decisions', 'Process-oriented', 'Scale-focused thinking'],
    icon: Briefcase,
    accentColor: 'hsl(var(--exp-accent2))',
  },
  {
    id: 'newmoney',
    name: 'The New Money',
    driver: 'Social Signaling',
    traits: ['Status-conscious choices', 'Trend-aware spending', 'Experience over assets'],
    icon: Gem,
    accentColor: 'hsl(var(--exp-accent))',
  },
];

export function ClientProfiles() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>('.client-card');

    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
      });

      gsap.fromTo(cards, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 border border-[hsl(var(--exp-border))] bg-[hsl(var(--exp-surface))] p-4 md:p-6"
    >
      <div className="exp-section-eyebrow mb-4">
        Psychographic Client Profiles
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {profiles.map((profile) => {
          const Icon = profile.icon;
          const isHovered = hoveredId === profile.id;
          const isExpanded = prefersReducedMotion || isHovered;

          return (
            <div
              key={profile.id}
              className={cn(
                'client-card relative p-4 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--exp-accent))]',
                'border border-[hsl(var(--exp-border))]',
                'bg-[hsl(var(--exp-surface2))]',
                'transition-all duration-300',
                isHovered && 'border-[hsl(var(--exp-accent)/0.3)] shadow-lg'
              )}
              role="button"
              tabIndex={0}
              aria-label={`${profile.name}: ${profile.driver}`}
              aria-expanded={isExpanded}
              aria-controls={`profile-traits-${profile.id}`}
              onMouseEnter={() => setHoveredId(profile.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(profile.id)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHoveredId(null);
              }}
              onClick={() => setHoveredId(profile.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setHoveredId((current) => current === profile.id ? null : profile.id);
                }
              }}
            >
              {/* Accent glow */}
              <div className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 0.15 : 0,
                  background: `radial-gradient(ellipse at 30% 20%, ${profile.accentColor}, transparent 70%)`,
                }}
              />

              <Icon className="w-6 h-6 md:w-8 md:h-8 mb-3 relative z-10" style={{ color: profile.accentColor }} />

              <h4 className="text-exp-text-primary font-exp-sans font-semibold text-sm md:text-base mb-1 relative z-10 tracking-[0.03em]">
                {profile.name}
              </h4>

              <div className="inline-block px-2 py-0.5 font-exp-mono text-[9px] tracking-[0.1em] uppercase mb-3 relative z-10
                            border border-[hsl(var(--exp-border))]"
                style={{ color: profile.accentColor }}
              >
                {profile.driver}
              </div>

              <motion.div
                id={`profile-traits-${profile.id}`}
                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                animate={prefersReducedMotion ? { height: 'auto', opacity: 1 } : { height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                aria-hidden={!isExpanded}
                className="overflow-hidden relative z-10"
              >
                <ul className="space-y-1 font-exp-serif text-[11px] md:text-xs text-exp-text-secondary">
                  {profile.traits.map((trait, i) => (
                    <motion.li
                      key={i}
                      initial={{ x: -10, opacity: 0 }}
                      animate={isHovered ? { x: 0, opacity: 1 } : {}}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full" style={{ background: profile.accentColor }} />
                      {trait}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {!prefersReducedMotion && !isHovered && (
                <p className="font-exp-mono text-[9px] text-exp-text-secondary/50 mt-2 italic relative z-10">
                  Focus or hover to reveal
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
