import { motion, useInView } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Instagram, Twitter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { MagneticButton } from '@/components/ui/MagneticButton';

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

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const firstName = personalInfo.name.split(' ')[0];
  const lastName = personalInfo.name.split(' ')[1];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Background layers */}
      <div className="absolute inset-0 bg-background" />
      <MeshGradient />
      <ParticleBackground />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)',
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-[10%] w-20 h-20 border border-primary/20 rounded-lg"
          style={{ transform: 'rotate(45deg)' }}
        />
        <motion.div
          animate={{ 
            y: [20, -20, 20],
            rotate: [0, -180, -360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-[15%] w-16 h-16 border border-accent/20 rounded-full"
        />
        <motion.div
          animate={{ 
            y: [-15, 25, -15],
            x: [-10, 10, -10],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 left-[20%] w-12 h-12 bg-primary/5 rounded-lg backdrop-blur-sm"
        />
        <motion.div
          animate={{ 
            y: [15, -25, 15],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-[10%] w-24 h-24 border border-primary/10 rounded-2xl"
        />
      </div>

      {/* Content */}
      <div className="relative container-custom text-center px-4 z-10">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Name - Split reveal */}
          <div className="overflow-hidden py-2">
            <motion.h1
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none"
            >
              {/* First name */}
              <motion.span
                initial={{ y: 120, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block text-foreground"
              >
                {firstName}
              </motion.span>
              {/* Last name with gradient */}
              <motion.span
                initial={{ y: 120, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block gradient-text text-shadow-glow"
              >
                {lastName}
              </motion.span>
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
          >
            {personalInfo.heroIntroduction}
          </motion.p>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="h-14 flex items-center justify-center"
          >
            <div className="relative h-10 overflow-hidden">
              {personalInfo.roles.map((role, index) => (
                <motion.div
                  key={role}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ 
                    y: index === roleIndex ? 0 : index < roleIndex ? -50 : 50,
                    opacity: index === roleIndex ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-2.5 bg-primary/10 border border-primary/20 rounded-full whitespace-nowrap"
                >
                  <Sparkles className="size-4 text-primary" />
                  <span className="text-base md:text-lg font-medium text-primary">
                    {role}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <MagneticButton strength={0.15}>
              <Button asChild size="lg" className="text-base h-14 px-8 rounded-full relative overflow-hidden group glow-effect-subtle">
                <Link to="/contact">
                  <span className="relative z-10 font-semibold">Hire Me</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.15}>
              <Button asChild variant="outline" size="lg" className="text-base h-14 px-8 rounded-full border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-primary/30 transition-all duration-300">
                <Link to="/portfolio">
                  <span className="font-medium">View My Work</span>
                </Link>
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex justify-center gap-3 pt-8"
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
                  transition={{ delay: 1.3 + index * 0.1, type: 'spring', stiffness: 300 }}
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                  aria-label={platform}
                >
                  <Icon className="size-5 text-muted-foreground group-hover:text-primary" />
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
        >
          <span className="text-xs uppercase tracking-widest">Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="size-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
