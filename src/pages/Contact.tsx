import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Instagram, Linkedin, Github, Twitter, Send, Clock } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { ContactForm } from '@/components/forms/ContactForm';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { KineticText } from '@/components/ui/KineticText';
import { MagneticCard } from '@/components/ui/MagneticCard';

gsap.registerPlugin(ScrollTrigger);

const socialBrandColors: Record<string, string> = {
  instagram: '#E1306C',
  linkedin: '#0A66C2',
  github: '#8B5CF6',
  twitter: '#1DA1F2',
};

/**
 * Contact page — Phase 6 Cyber-Luxury overhaul
 * KineticText hero, magnetic contact cards, spring-physics social icons,
 * claymorphism Quick Response, GSAP ScrollTrigger reveals
 */
export default function Contact() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Availability banner pulse gradient
      gsap.to('.availability-banner', {
        backgroundPosition: '200% center',
        duration: 4, repeat: -1, ease: 'none',
      });

      // ── Parallax: hero text drifts up on scroll ──
      gsap.to('.contact-hero-text', {
        y: -40,
        scrollTrigger: { trigger: '.contact-hero-text', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });

      // ── Counter-motion: form slides up, info slides down ──
      gsap.fromTo('.contact-form-section',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-form-section', start: 'top 80%' } }
      );
      gsap.to('.contact-form-section', {
        y: -20,
        scrollTrigger: { trigger: '.contact-form-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });

      // Contact info cards stagger with scale-on-scroll
      gsap.fromTo('.contact-info-card',
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.7, stagger: 0.15, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.contact-info-section', start: 'top 80%' },
        }
      );
      gsap.to('.contact-info-section', {
        y: 15,
        scrollTrigger: { trigger: '.contact-info-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      });

      // Social icons stagger with spring
      gsap.fromTo('.social-icon',
        { scale: 0, opacity: 0, rotation: -20 },
        {
          scale: 1, opacity: 1, rotation: 0,
          duration: 0.5, stagger: { each: 0.08, from: 'center' }, ease: 'back.out(3)',
          scrollTrigger: { trigger: '.social-section', start: 'top 85%' },
        }
      );

      // Quick Response card — scale-on-scroll
      gsap.fromTo('.quick-response-card',
        { y: 50, opacity: 0, scale: 0.88 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.quick-response-card', start: 'top 85%' },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { key: 'instagram', url: personalInfo.socialLinks.instagram, Icon: Instagram },
    { key: 'linkedin', url: personalInfo.socialLinks.linkedin, Icon: Linkedin },
    { key: 'github', url: personalInfo.socialLinks.github, Icon: Github },
    { key: 'twitter', url: personalInfo.socialLinks.twitter, Icon: Twitter },
  ].filter((s) => s.url);

  return (
    <>
      <SEOHead
        title="Contact"
        description={`Get in touch with ${personalInfo.name} for collaborations, projects, and growth partnerships. ${personalInfo.availability}`}
      />

      <div ref={pageRef} className="min-h-screen">
        {/* Hero Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 border-b border-border">
          <div className="contact-hero-text max-w-4xl mx-auto text-center space-y-6">
            <KineticText
              text="Get in Touch"
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide"
              variant="chars"
              stagger={0.04}
              duration={0.9}
              fromY={80}
              fromRotation={8}
            />
            <motion.p
              className="text-lg md:text-xl text-muted-foreground font-light tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Let's discuss your next project or collaboration
            </motion.p>
          </div>
        </section>

        {/* Availability Banner — pulse gradient sweep */}
        <section
          className="availability-banner py-6 px-6 lg:px-8 border-b border-primary/20 overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(90deg, hsl(var(--primary) / 0.03) 0%, hsl(var(--primary) / 0.1) 50%, hsl(var(--primary) / 0.03) 100%)',
            backgroundSize: '200% 100%',
          }}
        >
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center gap-3 text-center"
            >
              <div className="relative">
                <Clock className="size-5 text-primary" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
              </div>
              <span className="text-primary font-medium">{personalInfo.availability}</span>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <div className="contact-form-section space-y-6" style={{ opacity: 0 }}>
                <div className="space-y-3">
                  <KineticText
                    text="Send a Message"
                    as="h2"
                    className="text-3xl md:text-4xl font-light tracking-wide"
                    variant="words"
                    scrollTrigger
                    stagger={0.08}
                  />
                  <p className="text-muted-foreground font-light">
                    Fill out the form below and I'll get back to you within 24-48 hours.
                  </p>
                </div>
                <ContactForm />
              </div>

              {/* Contact Information */}
              <div className="contact-info-section space-y-8">
                <div className="space-y-3">
                  <KineticText
                    text="Contact Information"
                    as="h2"
                    className="text-3xl md:text-4xl font-light tracking-wide"
                    variant="words"
                    scrollTrigger
                    stagger={0.08}
                  />
                  <p className="text-muted-foreground font-light">
                    Prefer to reach out directly? Here's how you can contact me.
                  </p>
                </div>

                <Separator />

                {/* Contact Detail Cards — Magnetic */}
                <div className="space-y-4">
                  <MagneticCard className="contact-info-card" style={{ opacity: 0 }}>
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <Mail className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-light tracking-wide text-muted-foreground">Email</p>
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="text-base md:text-lg font-light hover:text-primary transition-colors"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>
                  </MagneticCard>

                  <MagneticCard className="contact-info-card" style={{ opacity: 0 }}>
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <Phone className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-light tracking-wide text-muted-foreground">Phone</p>
                        <a
                          href={`tel:${personalInfo.phone}`}
                          className="text-base md:text-lg font-light hover:text-primary transition-colors"
                        >
                          {personalInfo.phone}
                        </a>
                      </div>
                    </div>
                  </MagneticCard>

                  <MagneticCard className="contact-info-card" style={{ opacity: 0 }}>
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <MapPin className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-light tracking-wide text-muted-foreground">Location</p>
                        <p className="text-base md:text-lg font-light">{personalInfo.location}</p>
                      </div>
                    </div>
                  </MagneticCard>
                </div>

                <Separator />

                {/* Social Links — Spring physics hover */}
                <div className="social-section space-y-4">
                  <h3 className="text-lg font-light tracking-wide text-muted-foreground">
                    Connect on Social
                  </h3>
                  <div className="flex items-center gap-3">
                    {socialLinks.map(({ key, url, Icon }) => (
                      <motion.a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon p-3 border border-border rounded-xl transition-all duration-300"
                        style={{ opacity: 0 }}
                        whileHover={{
                          scale: 1.2,
                          boxShadow: `0 0 20px ${socialBrandColors[key]}40`,
                          borderColor: socialBrandColors[key],
                        }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        aria-label={key}
                      >
                        <Icon className="size-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Quick Response — Claymorphism */}
                <div
                  className="quick-response-card rounded-2xl p-6 relative overflow-hidden"
                  style={{
                    opacity: 0,
                    background: 'hsl(var(--card))',
                    boxShadow:
                      'inset 0 2px 4px hsl(var(--primary) / 0.08), inset 0 -2px 4px hsl(var(--background) / 0.5), 0 8px 24px -4px hsl(var(--foreground) / 0.08), 0 2px 8px -2px hsl(var(--foreground) / 0.04)',
                    border: '1px solid hsl(var(--border) / 0.6)',
                  }}
                >
                  {/* Soft inner highlight for claymorphism depth */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, hsl(var(--primary) / 0.06) 0%, transparent 50%, hsl(var(--primary) / 0.03) 100%)',
                    }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <Send className="size-5 text-primary" />
                      <h3 className="text-lg font-medium">Quick Response</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      I typically respond to messages within 24-48 hours. For urgent matters,
                      feel free to call directly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="h-16" />
      </div>
    </>
  );
}
