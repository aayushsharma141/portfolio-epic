import { motion, useScroll, useTransform } from 'framer-motion';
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
import { FloatingIcons } from '@/components/ui/FloatingIcons';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const { scrollY } = useScroll();

  // Multi-speed parallax layers
  const sphereY = useTransform(scrollY, [0, 600], [0, 120]);
  const sphereScale = useTransform(scrollY, [0, 600], [1, 1.15]);
  const textY = useTransform(scrollY, [0, 500], [0, -60]);
  const watermarkY = useTransform(scrollY, [0, 500], [0, 100]);
  const lightRayY = useTransform(scrollY, [0, 600], [0, 150]);
  const statsY = useTransform(scrollY, [0, 500], [0, -30]);
  const fadeOut = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.92]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Availability badge entrance
      gsap.fromTo('.hero-badge', { opacity: 0, y: 30, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: 0.3, ease: 'back.out(1.7)' });

      // Description fade-translate
      gsap.fromTo('.hero-desc', { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.5, ease: 'power3.out' });

      // CTA buttons stagger
      gsap.fromTo('.hero-cta', { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7, delay: 1.7, stagger: 0.15, ease: 'power3.out' });

      // Social links spring in
      gsap.fromTo('.hero-social', { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.5, delay: 2.0, stagger: 0.1, ease: 'back.out(3)' });

      // Stats scale-on-scroll entrance
      gsap.fromTo('.hero-stat', { opacity: 0, y: 40, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.2, stagger: 0.12, ease: 'back.out(1.7)' });

      // Sphere entrance — scale up from center
      gsap.fromTo('.hero-sphere-wrapper', { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 1.2, delay: 0.2, ease: 'power3.out' });
    }, ref);

    return () => ctx.revert();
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
      {/* Deep background */}
      <div className="absolute inset-0 bg-background" />
      <GridBackground className="z-0" />
      <ParallaxField className="z-[1]" />

      {/* Antigravity-style floating code icons — multi-speed */}
      <FloatingIcons className="z-[2]" count={24} />

      {/* Antimatter-style diagonal light ray — dramatic sweep */}
      <motion.div
        style={{ y: lightRayY, opacity: fadeOut }}
        className="absolute -left-[200px] -top-[100px] w-[800px] h-[1000px] pointer-events-none z-[3]"
      >
        <div
          className="w-full h-full"
          style={{
            background: `
              conic-gradient(
                from 200deg at 20% 40%,
                transparent 0deg,
                hsl(var(--brand-sky) / 0.12) 15deg,
                hsl(var(--brand-sky) / 0.25) 30deg,
                hsl(var(--brand-sky) / 0.12) 45deg,
                transparent 60deg,
                transparent 360deg
              )
            `,
            filter: 'blur(40px)',
          }}
        />
      </motion.div>

      {/* Background watermark text — slow parallax */}
      <motion.div
        style={{ y: watermarkY, opacity: 0.03 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-[4]"
      >
        <span className="text-[20vw] font-bold tracking-tighter text-foreground whitespace-nowrap select-none">
          AAYUSH
        </span>
      </motion.div>

      {/* ─── Centered Sphere (Antimatter-style: behind text) ─── */}
      <motion.div
        style={{ y: sphereY, scale: sphereScale, opacity: fadeOut }}
        className="hero-sphere-wrapper absolute inset-0 flex items-center justify-center pointer-events-none z-[5]"
      >
        <div className="w-[min(500px,80vw)] h-[min(500px,80vw)] md:w-[550px] md:h-[550px]">
          <SonarVisual className="w-full h-full" />
        </div>
      </motion.div>

      {/* ─── Main content overlaid on sphere ─── */}
      <motion.div
        style={{ y: textY, opacity: fadeOut, scale: heroScale }}
        className="relative z-10 container-custom px-4 py-20"
      >
        <div className="flex flex-col items-center text-center min-h-[65vh] justify-center">
          {/* Availability badge */}
          <div
            className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm mb-10"
            style={{ opacity: 0 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {personalInfo.availability}
            </span>
          </div>

          {/* Centered Kinetic Headlines */}
          <div className="space-y-1 max-w-4xl">
            <KineticText
              text="Building"
              as="h1"
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-foreground"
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
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] font-serif italic text-primary"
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
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-foreground"
              variant="words"
              stagger={0.12}
              delay={1.1}
              fromY={60}
              fromRotation={3}
              duration={0.9}
            />
          </div>

          {/* Description */}
          <p
            className="hero-desc mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            style={{ opacity: 0 }}
          >
            {personalInfo.heroIntroduction}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/contact" className="hero-cta" style={{ opacity: 0 }}>
              <ShinyButton>
                Start Your Project
                <ArrowUpRight className="size-5" />
              </ShinyButton>
            </Link>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="hero-cta h-14 px-8 rounded-full border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-primary/30 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <Link to="/portfolio">
                <span className="font-medium">View My Work</span>
              </Link>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 mt-8">
            {Object.entries(personalInfo.socialLinks).map(([platform, url]) => {
              if (!url) return null;
              const Icon = socialIcons[platform as keyof typeof socialIcons];
              if (!Icon) return null;
              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                  style={{ opacity: 0 }}
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={platform}
                >
                  <Icon className="size-5 text-muted-foreground hover:text-primary transition-colors" />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Stats Row — bottom of hero, counter-motion (rises slower) */}
        <motion.div
          style={{ y: statsY }}
          className="mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="hero-stat text-center" style={{ opacity: 0 }}>
              <div className="flex items-baseline gap-0.5 justify-center">
                <NumberTicker
                  value={stat.value}
                  suffix={stat.suffix}
                  delay={2.4 + index * 0.15}
                  className="text-3xl md:text-4xl font-bold text-foreground"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ delay: 2.8, duration: 0.8 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group z-10"
      >
        <span className="text-xs uppercase tracking-widest">Explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown className="size-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
