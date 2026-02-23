import { Instagram, Linkedin, Github, Twitter, Heart, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TextHoverEffect, FooterBackgroundGradient } from '@/components/ui/hover-footer';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
];

const helpfulLinks = [
  { name: 'FAQs', path: '#' },
  { name: 'Support', path: '/contact' },
  { name: 'Live Chat', path: '/contact', pulse: true },
];

/**
 * Premium footer with hover effects, navigation, and contact info
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);

  // GSAP stagger entrance for footer columns
  useEffect(() => {
    if (!footerRef.current) return;
    const ctx = gsap.context(() => {
      // Stagger footer columns
      gsap.from('.footer-col', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      // Stagger social icons
      gsap.from('.footer-social-icon', {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      // Bottom bar slide up
      gsap.from('.footer-bottom', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.3,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative border-t border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
      {/* Background gradient effects */}
      <FooterBackgroundGradient />

      <div className="relative container-custom py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="footer-col space-y-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="text-primary text-2xl">♥</span>
              <span className="text-2xl font-bold tracking-tight">
                {personalInfo.name.split(' ')[0]}
                <span className="gradient-text">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {personalInfo.tagline}. Building digital experiences with purpose and creativity.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-col space-y-4">
            <h4 className="font-semibold text-foreground">About Us</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm w-fit group"
                >
                  <span className="relative">
                    {link.name}
                    <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Helpful Links */}
          <div className="footer-col space-y-4">
            <h4 className="font-semibold text-foreground">Helpful Links</h4>
            <nav className="flex flex-col gap-2">
              {helpfulLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm w-fit flex items-center gap-2"
                >
                  {link.name}
                  {link.pulse && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-col space-y-4">
            <h4 className="font-semibold text-foreground">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="size-4 text-primary" />
                {personalInfo.email}
              </a>
              <a 
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="size-4 text-primary" />
                {personalInfo.phone}
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="size-4 text-primary" />
                {personalInfo.location}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="footer-bottom flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-3">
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
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="footer-social-icon p-2.5 rounded-lg bg-card/50 border border-border/50 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300"
                  aria-label={platform}
                >
                  <Icon className="size-4" />
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Built with <Heart className="size-3.5 text-red-500 fill-red-500" /> and purpose
          </p>
        </div>
      </div>

      {/* Large hover text effect */}
      <div className="relative h-32 md:h-40 -mb-4 flex items-center justify-center overflow-hidden">
        <TextHoverEffect 
          text="AAYUSH" 
          className="w-full max-w-4xl h-full"
        />
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
}
