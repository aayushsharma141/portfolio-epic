import { motion, useInView } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Instagram, Twitter, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { useRef, useEffect, useState } from 'react';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { GradientWave } from '@/components/ui/GradientWave';
import { FloatingShapes } from '@/components/ui/FloatingShapes';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { LetterReveal } from '@/components/ui/TextReveal';

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
};

export function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <GradientWave />
      <ParticleBackground />
      <FloatingShapes />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative container-custom text-center px-4 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-primary font-medium tracking-wide text-lg"
          >
            Hello, I'm
          </motion.p>

          {/* Name with letter reveal */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            >
              <LetterReveal 
                text={personalInfo.name.split(' ')[0]} 
                delay={0.4}
                className="text-foreground"
              />
              <br />
              <LetterReveal 
                text={personalInfo.name.split(' ')[1]} 
                delay={0.6}
                className="gradient-text"
              />
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="h-12 flex items-center justify-center"
          >
            <div className="relative h-8 overflow-hidden">
              {personalInfo.roles.map((role, index) => (
                <motion.span
                  key={role}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ 
                    y: index === roleIndex ? 0 : index < roleIndex ? -40 : 40,
                    opacity: index === roleIndex ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 px-4 py-1 text-base md:text-lg bg-primary/10 text-primary rounded-full font-medium whitespace-nowrap"
                >
                  {role}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons with Magnetic Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <MagneticButton strength={0.2}>
              <Button 
                size="lg" 
                className="text-base group relative overflow-hidden"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="relative z-10">Hire Me</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary to-accent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base relative overflow-hidden group"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="relative z-10 group-hover:text-primary-foreground transition-colors">View My Work</span>
                <motion.div
                  className="absolute inset-0 bg-primary -z-0"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex justify-center gap-4 pt-6"
          >
            {Object.entries(personalInfo.socialLinks).map(([platform, url], index) => {
              if (!url) return null;
              const Icon = socialIcons[platform as keyof typeof socialIcons];
              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.3 + index * 0.1, type: 'spring', stiffness: 300 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  aria-label={platform}
                >
                  <Icon className="size-5" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
        >
          <span className="text-sm">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="group-hover:text-primary transition-colors"
          >
            <ArrowDown className="size-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}