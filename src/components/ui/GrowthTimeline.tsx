import { motion } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Lightbulb, TrendingUp, Target, Sparkles, Heart, Compass, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ContainerScroll } from './container-scroll-animation';
import { Button } from './button';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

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

/**
 * Enhanced Growth Timeline with ContainerScroll animation
 * Features 3D scroll-based rotation and interactive milestone cards
 */
export function GrowthTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  // Auto-advance through milestones only when motion is permitted.
  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % milestones.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, prefersReducedMotion]);

  const navigate = useCallback((direction: 'prev' | 'next') => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? milestones.length - 1 : prev - 1;
      }
      return (prev + 1) % milestones.length;
    });
  }, []);

  const currentMilestone = milestones[activeIndex];
  const Icon = currentMilestone.icon;

  return (
    <div ref={containerRef} className="relative">
      {/* Interactive Timeline Display */}
      <div className="relative bg-gradient-to-br from-card via-card/80 to-background rounded-3xl border border-border/50 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1/2 bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[80px]" />
        </div>

        {/* Main content grid */}
        <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-6 md:p-10">
          {/* Left side - Active milestone */}
          <div className="space-y-6">
            {/* Year badge and navigation */}
            <div className="flex items-center justify-between">
              <motion.div
                key={currentMilestone.year}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
                <span className="text-2xl md:text-3xl font-bold text-primary">
                  {currentMilestone.year}
                </span>
              </motion.div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate('prev')}
                  className="rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="size-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate('next')}
                  className="rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="size-5" />
                </Button>
              </div>
            </div>

            {/* Title and description */}
            <motion.div
              key={`content-${activeIndex}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <h3 className="text-3xl md:text-4xl font-bold">{currentMilestone.title}</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {currentMilestone.description}
              </p>
            </motion.div>

            {/* Philosophy quote */}
            {currentMilestone.philosophy && (
              <motion.div
                key={`quote-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-5 rounded-2xl bg-secondary/30 border border-border/30"
              >
                <p className="text-sm md:text-base italic text-muted-foreground">
                  {currentMilestone.philosophy}
                </p>
              </motion.div>
            )}

            {/* Progress dots */}
            <div className="flex gap-2 pt-4">
              {milestones.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActiveIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-primary w-8'
                      : 'bg-muted-foreground/30 w-2 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to milestone ${index + 1}`}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={prefersReducedMotion}
              aria-label={isAutoPlaying ? 'Pause timeline autoplay' : 'Resume timeline autoplay'}
              onClick={() => setIsAutoPlaying((playing) => !playing)}
              className="mt-3 gap-2 text-muted-foreground"
            >
              {isAutoPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
              {prefersReducedMotion ? 'Autoplay off' : isAutoPlaying ? 'Pause' : 'Play'}
            </Button>
          </div>

          {/* Right side - Timeline cards preview */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full max-h-[400px] flex items-center justify-center">
                {/* Stacked cards effect */}
                {milestones.slice(0, 3).map((milestone, index) => {
                  const isActive = (activeIndex + index) % milestones.length;
                  const currentItem = milestones[isActive];
                  const ItemIcon = currentItem.icon;
                  
                  return (
                    <motion.div
                      key={`stack-${isActive}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: index === 0 ? 1 : 0.5 - index * 0.15,
                        scale: 1 - index * 0.05,
                        y: index * 20,
                        x: index * 15,
                        rotateZ: index * 2,
                      }}
                      transition={{ duration: 0.4 }}
                      className="absolute w-4/5 aspect-[4/3] rounded-2xl bg-card border border-border/50 p-6 shadow-xl"
                      style={{ zIndex: 10 - index }}
                    >
                      <div className="h-full flex flex-col justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-primary/10 text-primary">
                            <ItemIcon className="size-5" />
                          </div>
                          <span className="text-lg font-semibold">{currentItem.year}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-lg mb-1">{currentItem.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {currentItem.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary/30">
          <motion.div
            className="h-full bg-primary"
            animate={{
              width: `${((activeIndex + 1) / milestones.length) * 100}%`,
            }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
    </div>
  );
}
