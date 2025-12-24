import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, TrendingUp, Target, Sparkles, Heart, Compass } from 'lucide-react';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  philosophy?: string;
}

const milestones: Milestone[] = [
  {
    year: '2020',
    title: 'The Beginning',
    description: 'Started my professional journey at Loksatta, learning the fundamentals of data research and market analysis.',
    icon: Compass,
    philosophy: '"Every master was once a disaster. Every journey begins with a single step."',
  },
  {
    year: '2022',
    title: 'Systems Mastery',
    description: 'Joined SY Pharma and discovered my passion for creating efficient systems — reducing payroll processing time by 90%.',
    icon: TrendingUp,
    philosophy: '"Discipline is the bridge between goals and accomplishment."',
  },
  {
    year: '2024',
    title: 'Creative Evolution',
    description: 'Expanded into web development and digital coordination, merging technical skills with creative vision.',
    icon: Lightbulb,
    philosophy: '"Growth happens at the intersection of discipline and creativity."',
  },
  {
    year: '2025',
    title: 'Multidisciplinary Growth',
    description: 'At Cross Angle Interior, I now bridge operations and digital creation, building websites and managing complete workflows.',
    icon: Target,
    philosophy: '"I examine my own path — questioning, learning, growing."',
  },
  {
    year: 'Present',
    title: 'Continuous Evolution',
    description: 'Every day is an opportunity to learn, create, and contribute. The journey of growth never truly ends.',
    icon: Sparkles,
    philosophy: '"The expert in anything was once a beginner."',
  },
  {
    year: 'Future',
    title: 'Vision Ahead',
    description: 'Seeking meaningful collaborations with growth-driven clients and mentors to create lasting impact.',
    icon: Heart,
    philosophy: '"The best time to plant a tree was 20 years ago. The second best time is now."',
  },
];

export function GrowthTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* Horizontal scrollable container */}
      <div 
        ref={containerRef}
        className="flex gap-8 overflow-x-auto pb-8 px-4 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone.year}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex-shrink-0 w-80 scroll-snap-align-start"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="relative h-full">
              {/* Connection line */}
              {index < milestones.length - 1 && (
                <div className="absolute top-8 left-full w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent hidden sm:block" />
              )}

              {/* Card */}
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-card border border-border rounded-2xl p-6 h-full relative overflow-hidden group"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Year badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <milestone.icon className="size-5" />
                    </div>
                    <span className="text-sm font-bold text-primary">{milestone.year}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-2">{milestone.title}</h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {milestone.description}
                  </p>

                  {/* Philosophy quote */}
                  {milestone.philosophy && (
                    <div className="pt-4 border-t border-border/50">
                      <p className="text-xs italic text-muted-foreground/80">
                        {milestone.philosophy}
                      </p>
                    </div>
                  )}
                </div>

                {/* Decorative corner */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-muted-foreground/50 text-sm flex items-center gap-1"
        >
          <span className="hidden sm:inline">Scroll</span>
          <span>→</span>
        </motion.div>
      </div>
    </div>
  );
}