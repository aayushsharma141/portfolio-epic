import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Simplified About section for homepage
 * Uses GSAP ScrollTrigger for staggered reveals
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const highlights = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Delivered', value: '15+' },
    { label: 'Happy Clients', value: '10+' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { opacity: 0, x: -60, scale: 0.95 },
          {
            opacity: 1, x: 0, scale: 1,
            duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Content reveal
      if (contentRef.current) {
        const els = contentRef.current.querySelectorAll('.gsap-reveal');
        gsap.fromTo(els,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.7, ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats counter reveal
      if (statsRef.current) {
        const cards = statsRef.current.querySelectorAll('.stat-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.6, ease: 'back.out(1.7)',
            stagger: 0.12,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section-padding bg-secondary/30 relative overflow-hidden" ref={sectionRef}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.05, 0.03] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-accent rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative">
        {/* Header — Kinetic Typography */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 uppercase tracking-wider text-sm">About Me</p>
          <KineticText
            text="The Journey of Evolution"
            as="h2"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            variant="words"
            stagger={0.1}
            scrollTrigger
            fromY={50}
            duration={0.8}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative" style={{ opacity: 0 }}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src={personalInfo.portraitImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Sparkles className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Open to Opportunities</p>
                    <p className="text-sm text-muted-foreground">{personalInfo.availability}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-primary/20 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-accent/20 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-8">
            <div className="gsap-reveal" style={{ opacity: 0 }}>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                A Multidisciplinary Professional
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {personalInfo.biography.split('\n\n').slice(0, 2).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4 py-6">
              {highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-card text-center p-4 rounded-2xl bg-card border border-border/50"
                  style={{ opacity: 0 }}
                >
                  <p className="text-3xl font-bold gradient-text-static">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="gsap-reveal" style={{ opacity: 0 }}>
              <Button asChild size="lg" className="rounded-full">
                <Link to="/about">
                  Read My Full Story
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
