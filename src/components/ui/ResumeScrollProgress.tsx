import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';
import { Briefcase, GraduationCap, Award, Wrench } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Section {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const sections: Section[] = [
  { id: 'resume-experience', label: 'Experience', icon: <Briefcase className="size-3.5" /> },
  { id: 'resume-education', label: 'Education', icon: <GraduationCap className="size-3.5" /> },
  { id: 'resume-certifications', label: 'Certifications', icon: <Award className="size-3.5" /> },
  { id: 'resume-tools', label: 'Tools', icon: <Wrench className="size-3.5" /> },
];

/**
 * Vertical scroll progress indicator for the Resume page.
 * Shows which section is currently in view with a filling progress line.
 */
export function ResumeScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    sections.forEach((section, i) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 40%',
        end: 'bottom 40%',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      });
      triggers.push(st);
    });

    // Overall progress
    const resumeContainer = document.getElementById('resume-container');
    if (resumeContainer) {
      const st = ScrollTrigger.create({
        trigger: resumeContainer,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const nextProgress = self.progress;
          setProgress((current) =>
            Math.round(current * 100) === Math.round(nextProgress * 100) ? current : nextProgress
          );
        },
      });
      triggers.push(st);
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-0"
    >
      {sections.map((section, i) => (
        <div key={section.id} className="flex flex-col items-center">
          {/* Dot */}
          <motion.button
            onClick={() => {
              const el = document.getElementById(section.id);
              el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
            }}
            className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 cursor-pointer ${
              i <= activeIndex
                ? 'border-primary bg-primary/20 text-primary'
                : 'border-border bg-card text-muted-foreground'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            title={section.label}
          >
            {section.icon}
            {/* Label tooltip */}
            <span
              className={`absolute left-10 whitespace-nowrap text-xs font-medium px-2 py-1 rounded bg-card border border-border transition-opacity duration-200 pointer-events-none ${
                i === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {section.label}
            </span>
          </motion.button>

          {/* Connector line */}
          {i < sections.length - 1 && (
            <div className="relative w-0.5 h-12 bg-border/30 overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full bg-primary"
                animate={{
                  height: i < activeIndex ? '100%' : '0%',
                }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
            </div>
          )}
        </div>
      ))}

      {/* Overall progress percentage */}
      <div className="mt-4 text-xs text-muted-foreground font-mono">
        {Math.round(progress * 100)}%
      </div>
    </div>
  );
}
