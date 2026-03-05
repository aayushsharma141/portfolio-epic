import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { personalInfo } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';
import { MagneticButton } from '@/components/ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
};

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Parallax: orbs drift with scroll ──
      gsap.to('.contact-orb-1', {
        y: -130, x: 50, scale: 1.5,
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.contact-orb-2', {
        y: 100, x: -40, scale: 0.6,
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
      });

      // ── Counter-motion: info slides in from left, form from right ──
      if (infoRef.current) {
        const cards = infoRef.current.querySelectorAll('.contact-item');
        gsap.set(cards, { opacity: 0, x: -40 });
        gsap.to(cards, {
          opacity: 1, x: 0,
          duration: 0.6, ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: infoRef.current, start: 'top 85%' },
        });
        // Subtle upward drift
        gsap.to(infoRef.current, {
          y: -25,
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      }

      if (formRef.current) {
        gsap.set(formRef.current, { opacity: 0, x: 60, rotateY: 5 });
        gsap.to(formRef.current, {
          opacity: 1, x: 0, rotateY: 0,
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%' },
        });
        // Subtle downward drift (counter-motion)
        gsap.to(formRef.current, {
          y: 15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({ title: "Message sent!", description: "Thanks for reaching out. I'll get back to you soon!" });
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClasses = (fieldName: string) => `
    w-full px-4 py-3.5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 outline-none 
    transition-all duration-300 text-foreground placeholder:text-muted-foreground/50
    ${focusedField === fieldName 
      ? 'border-brand-sky ring-2 ring-brand-sky/20 shadow-lg shadow-brand-sky/10' 
      : 'hover:border-brand-sky/30'}
  `;

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark to-brand-dark" />
      
      {/* Animated orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="contact-orb-1 absolute -top-40 -right-40 w-[500px] h-[500px] bg-brand-sky/20 rounded-full blur-[120px]" />
        <div className="contact-orb-2 absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-brand-sky/15 rounded-full blur-[100px]" />
      </div>

      <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />

      <div className="container-custom relative">
        {/* Header — Kinetic */}
        <div className="text-center mb-16">
          <p className="text-brand-sky font-medium mb-3 uppercase tracking-wider text-sm">Get In Touch</p>
          <KineticText
            text="Let's Build Something Amazing Together"
            as="h2"
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold max-w-3xl mx-auto leading-tight"
            variant="words"
            stagger={0.08}
            scrollTrigger
            fromY={50}
            duration={0.8}
          />
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto text-lg">
            Have a project in mind? I'm always open to discussing new opportunities and creative collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div ref={infoRef} className="space-y-8">
            <div className="contact-item">
              <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
              <p className="text-muted-foreground">Feel free to reach out through any of the channels below.</p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
              ].map((item) => (
                <div key={item.label} className="contact-item">
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-4 p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-brand-sky/40 hover:shadow-lg hover:shadow-brand-sky/10 transition-all duration-300 group">
                      <div className="p-3 rounded-xl bg-brand-sky/10 group-hover:bg-brand-sky/20 transition-colors">
                        <item.icon className="size-5 text-brand-sky" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50">
                      <div className="p-3 rounded-xl bg-brand-sky/10">
                        <item.icon className="size-5 text-brand-sky" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="contact-item">
              <p className="text-sm text-muted-foreground mb-4">Follow me on social media</p>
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
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-brand-sky hover:text-brand-dark hover:border-brand-sky transition-all duration-300 shadow-lg shadow-transparent hover:shadow-brand-sky/20"
                      aria-label={platform}
                    >
                      <Icon className="size-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div ref={formRef}>
            <form onSubmit={handleSubmit} className="space-y-5 bg-card/30 backdrop-blur-sm p-8 rounded-2xl border border-border/50 relative overflow-hidden">
              <motion.div
                animate={{ opacity: focusedField ? 0.5 : 0 }}
                className="absolute inset-0 bg-gradient-to-br from-brand-sky/5 to-transparent pointer-events-none"
              />

              <div className="grid sm:grid-cols-2 gap-4 relative">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground/80">Your Name</label>
                  <input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} required className={inputClasses('name')} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground/80">Email Address</label>
                  <input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} required className={inputClasses('email')} />
                </div>
              </div>

              <div className="relative">
                <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground/80">Subject</label>
                <input id="subject" name="subject" placeholder="Project inquiry" value={formData.subject} onChange={handleChange} onFocus={() => setFocusedField('subject')} onBlur={() => setFocusedField(null)} required className={inputClasses('subject')} />
              </div>

              <div className="relative">
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground/80">Message</label>
                <textarea id="message" name="message" placeholder="Tell me about your project..." rows={5} value={formData.message} onChange={handleChange} onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)} required className={`${inputClasses('message')} resize-none`} />
              </div>

              <MagneticButton strength={0.15} className="w-full">
                <Button type="submit" className="w-full group relative overflow-hidden bg-brand-sky hover:bg-brand-sky/90 text-brand-dark font-semibold rounded-xl h-12" size="lg" disabled={isSubmitting}>
                  <span className="relative z-10 flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <motion.div className="ml-2" whileHover={{ x: 5 }}>
                          <Send className="size-4" />
                        </motion.div>
                      </>
                    )}
                  </span>
                </Button>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
