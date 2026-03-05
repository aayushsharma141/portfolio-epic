import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillCategories, tools } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';
import { SkillWheel } from '@/components/ui/SkillWheel';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { Terminal, Users, Briefcase, Code, Settings } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categoryIcons = {
  'Administration & Operations': Briefcase,
  'Technical Skills': Code,
  'Soft Skills': Users,
};

const categoryColors = {
  'Administration & Operations': 'from-brand-sky to-cyan-400',
  'Technical Skills': 'from-brand-sky to-blue-400',
  'Soft Skills': 'from-brand-sky to-teal-400',
};

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const [showWheel, setShowWheel] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Parallax: background blurs drift at different rates ──
      gsap.to('.skills-orb-1', {
        y: -120, x: 40, scale: 1.4,
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.skills-orb-2', {
        y: 90, x: -30, scale: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
      });

      // ── Scale-on-scroll: bento cards scale up from smaller ──
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.skill-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 60, scale: 0.85, rotateX: 10 },
          {
            opacity: 1, y: 0, scale: 1, rotateX: 0,
            duration: 0.8, ease: 'power3.out',
            stagger: 0.18,
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          }
        );
      }

      // ── Tools pills with wave-like stagger ──
      if (toolsRef.current) {
        const pills = toolsRef.current.querySelectorAll('.tool-pill');
        gsap.fromTo(pills,
          { opacity: 0, scale: 0.6, y: 30, rotation: -8 },
          {
            opacity: 1, scale: 1, y: 0, rotation: 0,
            duration: 0.5, ease: 'back.out(2)',
            stagger: { each: 0.04, from: 'center' },
            scrollTrigger: { trigger: toolsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [showWheel]);

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-brand-dark" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="skills-orb-1 absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-sky/5 rounded-full blur-[120px]" />
        <div className="skills-orb-2 absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-brand-sky/3 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative">
        {/* Header — Kinetic */}
        <div className="text-center mb-16">
          <p className="text-brand-sky font-medium mb-3 uppercase tracking-wider text-sm">What I Do</p>
          <KineticText
            text="Skills & Expertise"
            as="h2"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            variant="words"
            stagger={0.12}
            scrollTrigger
            fromY={50}
            duration={0.8}
          />
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-card/50 backdrop-blur-sm rounded-full p-1 border border-border/50">
            <button
              onClick={() => setShowWheel(true)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                showWheel 
                  ? 'bg-brand-sky text-brand-dark shadow-lg shadow-brand-sky/30' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Interactive Wheel
            </button>
            <button
              onClick={() => setShowWheel(false)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                !showWheel 
                  ? 'bg-brand-sky text-brand-dark shadow-lg shadow-brand-sky/30' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Bento Grid
            </button>
          </div>
        </div>

        {/* Interactive Skill Wheel */}
        {showWheel ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-16"
          >
            <SkillWheel categories={skillCategories} />
          </motion.div>
        ) : (
          /* Bento Grid with GSAP stagger */
          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = categoryIcons[category.category as keyof typeof categoryIcons] || Settings;
              const gradient = categoryColors[category.category as keyof typeof categoryColors] || 'from-brand-sky to-cyan-400';
              
              return (
                <div
                  key={category.category}
                  className={`skill-card ${categoryIndex === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                  style={{ opacity: 0 }}
                >
                  <SpotlightCard className="h-full">
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
                        <Icon className="size-5 text-brand-dark" />
                      </div>
                      <h3 className="text-lg font-semibold">{category.category}</h3>
                    </div>

                    {/* Skills with Progress */}
                    <div className="space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground/90">{skill.name}</span>
                            <span className="text-brand-sky font-medium">{skill.level}%</span>
                          </div>
                          <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-gradient-to-r ${gradient} rounded-full skill-bar`}
                              style={{ width: '0%' }}
                              data-width={`${skill.level}%`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Decorative element */}
                    {categoryIndex === 1 && (
                      <div className="mt-6 p-3 rounded-lg bg-brand-dark/50 border border-brand-sky/20 font-mono text-xs text-brand-sky/70">
                        <div className="flex items-center gap-2 mb-2">
                          <Terminal className="size-3" />
                          <span className="text-muted-foreground">terminal</span>
                        </div>
                        <code>$ npm run build ✓</code>
                      </div>
                    )}
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        )}

        {/* Tools with GSAP stagger */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-6">Tools I Use</h3>
          <div ref={toolsRef} className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <span
                key={tool.name}
                className="tool-pill px-4 py-2 bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-brand-sky hover:text-brand-dark hover:border-brand-sky text-muted-foreground rounded-full text-sm font-medium transition-all duration-300 cursor-default shadow-lg shadow-transparent hover:shadow-brand-sky/20"
                style={{ opacity: 0 }}
              >
                {tool.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
