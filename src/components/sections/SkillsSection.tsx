import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { skillCategories, tools } from '@/data/portfolio';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SkillWheel } from '@/components/ui/SkillWheel';

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showWheel, setShowWheel] = useState(true);

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-primary font-medium mb-2">What I Do</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
        </ScrollReveal>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-secondary rounded-full p-1">
            <button
              onClick={() => setShowWheel(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                showWheel 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              Interactive Wheel
            </button>
            <button
              onClick={() => setShowWheel(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !showWheel 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              Grid View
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
          /* Skills Grid */
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.15 }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="relative bg-card rounded-2xl border border-border p-6 group cursor-default overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <h3 className="text-xl font-semibold mb-6 relative">{category.category}</h3>
                <div className="space-y-4 relative">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.8 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                          className="text-muted-foreground"
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1.2, 
                            delay: 0.5 + categoryIndex * 0.15 + skillIndex * 0.08,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full relative"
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
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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
                className="px-4 py-2 bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground rounded-full text-sm font-medium transition-colors cursor-default"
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
