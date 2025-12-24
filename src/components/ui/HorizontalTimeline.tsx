import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import type { WorkExperience } from '@/types';

interface HorizontalTimelineProps {
  items: WorkExperience[];
}

export function HorizontalTimeline({ items }: HorizontalTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const { scrollXProgress } = useScroll({
    container: scrollRef,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-secondary rounded-full overflow-hidden z-10">
        <motion.div
          style={{ scaleX: scrollXProgress, transformOrigin: 'left' }}
          className="h-full bg-gradient-to-r from-primary to-accent"
        />
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute top-4 right-0 text-sm text-muted-foreground flex items-center gap-2"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </motion.div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-hide pt-12 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex gap-8 px-4 min-w-max">
          {items.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  className="w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/20"
                />
                <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
              </div>

              {/* Card */}
              <div className="w-80 bg-card rounded-2xl border border-border p-6 relative overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg group-hover:shadow-primary/10">
                {/* Glow effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none"
                />

                {/* Date badge */}
                <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3">
                  <Calendar className="size-4" />
                  <span>{job.startDate} - {job.endDate}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {job.title}
                </h3>

                {/* Company & Location */}
                <div className="flex flex-col gap-1 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="size-4" />
                    <span className="text-sm">{job.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {job.description}
                </p>

                {/* Key achievements */}
                <div className="space-y-1">
                  {job.achievements.slice(0, 3).map((achievement, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <span className="text-primary mt-0.5">•</span>
                      <span className="line-clamp-1">{achievement}</span>
                    </motion.div>
                  ))}
                  {job.achievements.length > 3 && (
                    <span className="text-xs text-primary">+{job.achievements.length - 3} more</span>
                  )}
                </div>

                {/* Index indicator */}
                <div className="absolute bottom-4 right-4 text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                  0{index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Custom scrollbar hide */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
