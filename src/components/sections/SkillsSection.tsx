import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { skillCategories, tools } from '@/data/portfolio';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SkillWheel } from '@/components/ui/SkillWheel';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { Terminal, Palette, Users, Briefcase, Code, Settings } from 'lucide-react';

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
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showWheel, setShowWheel] = useState(false);

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-brand-dark" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-sky/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-brand-sky/3 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-brand-sky font-medium mb-3 uppercase tracking-wider text-sm">What I Do</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Skills & <span className="font-serif italic text-brand-sky">Expertise</span>
          </h2>
        </ScrollReveal>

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
          /* Bento Grid with SpotlightCards */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = categoryIcons[category.category as keyof typeof categoryIcons] || Settings;
              const gradient = categoryColors[category.category as keyof typeof categoryColors] || 'from-brand-sky to-cyan-400';
              
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.15 }}
                  className={categoryIndex === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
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
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skill.name} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground/90">{skill.name}</span>
                            <motion.span 
                              initial={{ opacity: 0 }}
                              animate={isInView ? { opacity: 1 } : {}}
                              transition={{ delay: 0.8 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                              className="text-brand-sky font-medium"
                            >
                              {skill.level}%
                            </motion.span>
                          </div>
                          <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={isInView ? { width: `${skill.level}%` } : {}}
                              transition={{ 
                                duration: 1.2, 
                                delay: 0.5 + categoryIndex * 0.15 + skillIndex * 0.08,
                                ease: [0.16, 1, 0.3, 1]
                              }}
                              className={`h-full bg-gradient-to-r ${gradient} rounded-full relative`}
                            >
                              {/* Shine effect */}
                              <motion.div
                                initial={{ x: '-100%' }}
                                animate={isInView ? { x: '200%' } : {}}
                                transition={{ 
                                  duration: 1, 
                                  delay: 1.5 + categoryIndex * 0.1,
                                  ease: 'easeInOut'
                                }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                              />
                            </motion.div>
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
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Tools with stagger animation */}
        <ScrollReveal delay={0.4} className="text-center">
          <h3 className="text-xl font-semibold mb-6">Tools I Use</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool, index) => (
              <motion.span
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.8 + index * 0.05,
                  type: 'spring',
                  stiffness: 200
                }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-brand-sky hover:text-brand-dark hover:border-brand-sky text-muted-foreground rounded-full text-sm font-medium transition-all duration-300 cursor-default shadow-lg shadow-transparent hover:shadow-brand-sky/20"
              >
                {tool.name}
              </motion.span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
