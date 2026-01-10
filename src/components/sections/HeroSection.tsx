import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Instagram, Twitter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { MeshGradient } from '@/components/ui/MeshGradient';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ParticleTextEffect } from '@/components/ui/particle-text-effect';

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
  const y2 = useTransform(scrollY, [0, 500], [0, 120]);
  const y3 = useTransform(scrollY, [0, 500], [0, 160]);
  const y4 = useTransform(scrollY, [0, 500], [0, 200]);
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

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Background layers with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 bg-background" />
      <motion.div style={{ y: bgY, opacity }}>
        <MeshGradient />
      </motion.div>
      <motion.div style={{ y: bgY, opacity }}>
        <ParticleBackground />
      </motion.div>

      {/* Grid pattern overlay with parallax */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-0 opacity-[0.03]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            transform: 'perspective(500px) rotateX(60deg)',
            transformOrigin: 'center top',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Floating geometric shapes with parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ y: y1 }}
          animate={{ 
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-[10%] w-20 h-20 border border-primary/20 rounded-lg"
        />
        <motion.div
          style={{ y: y2 }}
          animate={{ 
            rotate: [0, -180, -360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-[15%] w-16 h-16 border border-accent/20 rounded-full"
        />
        <motion.div
          style={{ y: y3 }}
          animate={{ 
            x: [-10, 10, -10],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 left-[20%] w-12 h-12 bg-primary/5 rounded-lg backdrop-blur-sm"
        />
        <motion.div
          style={{ y: y4 }}
          animate={{ 
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-[10%] w-24 h-24 border border-primary/10 rounded-2xl"
        />
        
        {/* Additional parallax elements */}
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[15%] right-[30%] w-8 h-8 bg-accent/10 rounded-full blur-sm"
        />
        <motion.div
          style={{ y: y3 }}
          className="absolute bottom-[20%] left-[35%] w-6 h-6 border border-primary/15 rounded"
        />
      </div>

      {/* Content with parallax */}
      <motion.div 
        style={{ y: bgY, opacity, scale }}
        className="relative container-custom text-center px-4 z-10"
      >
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

          {/* Particle Text Effect - Name Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="py-4"
          >
            <ParticleTextEffect 
              words={["AAYUSH", "SHARMA", "CREATOR", "STRATEGIST"]} 
              className="h-[150px] md:h-[200px]"
            />
          </motion.div>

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
      </motion.div>
    </section>
  );
}
