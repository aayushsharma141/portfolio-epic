import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { GridBackground } from '@/components/ui/grid-background';
import { SonarVisual } from '@/components/ui/sonar-visual';
import { ShinyButton } from '@/components/ui/shiny-button';
import { NumberTicker } from '@/components/ui/number-ticker';
import { KineticText } from '@/components/ui/KineticText';
import { ParallaxField } from '@/components/ui/ParallaxField';

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

export function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [roleIndex, setRoleIndex] = useState(0);

  // Parallax scroll effects
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 80]);
  const bgY = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { value: 50, suffix: '+', label: 'Projects Delivered' },
    { value: 100, suffix: '%', label: 'Client Satisfaction' },
    { value: 24, suffix: '/7', label: 'Support Available' },
  ];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Deep black background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Grid background with fade */}
      <GridBackground className="z-0" />

      {/* Parallax floating geometry field */}
      <ParallaxField className="z-[1]" />

      {/* Light ray effect from left — enhanced parallax */}
      <motion.div
        style={{ y: useTransform(scrollY, [0, 600], [0, 120]), opacity }}
        className="absolute -left-40 top-0 w-[600px] h-[800px] pointer-events-none z-0"
      >
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at left center, 
                hsl(var(--brand-sky) / 0.15) 0%, 
                hsl(var(--brand-sky) / 0.05) 30%, 
                transparent 60%
              )
            `,
            transform: 'rotate(-15deg)',
          }}
        />
      </motion.div>

      {/* Large background text — parallax drift */}
      <motion.div
        style={{ y: y1, opacity: 0.03 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <span className="text-[20vw] font-bold tracking-tighter text-foreground whitespace-nowrap select-none">
          AAYUSH
        </span>
      </motion.div>

      {/* Main content - Two column layout */}
      <motion.div 
        style={{ y: bgY, opacity, scale }}
        className="relative container-custom px-4 z-10 py-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[70vh]">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Main Headline — GSAP Kinetic Typography */}
            <div className="space-y-1">
              <KineticText
                text="Building"
                as="h1"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground"
                variant="chars"
                stagger={0.04}
                delay={0.4}
                fromY={50}
                fromRotation={8}
                duration={0.7}
              />
              <KineticText
                text="Digital Solutions"
                as="h1"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] font-serif italic text-primary"
                variant="chars"
                stagger={0.03}
                delay={0.7}
                fromY={40}
                fromRotation={5}
                duration={0.7}
              />
              <KineticText
                text="That Matter"
                as="h1"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground"
                variant="words"
                stagger={0.12}
                delay={1.1}
                fromY={60}
                fromRotation={3}
                duration={0.9}
              />
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              {personalInfo.heroIntroduction}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="/contact">
                <ShinyButton>
                  Start Your Project
                  <ArrowUpRight className="size-5" />
                </ShinyButton>
              </Link>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 rounded-full border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-primary/30 transition-all duration-300"
              >
                <Link to="/portfolio">
                  <span className="font-medium">View My Work</span>
                </Link>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.9, duration: 0.8 }}
              className="flex gap-3 pt-4"
            >
              {Object.entries(personalInfo.socialLinks).map(([platform, url], index) => {
                if (!url) return null;
                const Icon = socialIcons[platform as keyof typeof socialIcons];
                if (!Icon) return null;
                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 2.0 + index * 0.1, type: 'spring', stiffness: 300 }}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    aria-label={platform}
                  >
                    <Icon className="size-5 text-muted-foreground hover:text-primary transition-colors" />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column - Sonar Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative h-[400px] lg:h-[500px] hidden md:block"
          >
            <SonarVisual className="w-full h-full" />
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.0, duration: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center lg:justify-start gap-8 md:gap-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center lg:text-left">
              <div className="flex items-baseline gap-0.5">
                <NumberTicker
                  value={stat.value}
                  suffix={stat.suffix}
                  delay={2.2 + index * 0.15}
                  className="text-3xl md:text-4xl font-bold text-foreground"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 2.5, duration: 0.8 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group z-10"
      >
        <span className="text-xs uppercase tracking-widest">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="size-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
