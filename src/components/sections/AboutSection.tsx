import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { GrowthTimeline } from '@/components/ui/GrowthTimeline';

const philosophicalQuotes = [
  {
    quote: "Every skill mastered is a tool for service.",
    context: "On Purpose",
  },
  {
    quote: "I examine my own path — questioning, learning, growing with every challenge.",
    context: "On Growth",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-secondary/30 relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-primary font-medium mb-2">About Me</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            The Journey of <span className="gradient-text">Evolution</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            From administration to digital creation — every step has been a lesson in growth.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={personalInfo.portraitImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 bg-card/90 backdrop-blur-md rounded-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Sparkles className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Available for</p>
                    <p className="text-xs text-muted-foreground">{personalInfo.availability}</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                A Multidisciplinary Professional
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {personalInfo.biography.split('\n\n').slice(0, 3).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Philosophical Quotes */}
            <div className="grid gap-4 pt-4">
              {philosophicalQuotes.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-3 p-4 bg-card rounded-xl border border-border"
                >
                  <Quote className="size-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium italic">"{item.quote}"</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.context}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button asChild className="mt-4">
              <Link to="/about">
                Read My Full Story
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Growth Timeline Section */}
        <ScrollReveal className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              My <span className="gradient-text">Growth Timeline</span>
            </h3>
            <p className="text-muted-foreground">
              Every project is a chapter in my professional story
            </p>
          </div>
          <GrowthTimeline />
        </ScrollReveal>
      </div>
    </section>
  );
}