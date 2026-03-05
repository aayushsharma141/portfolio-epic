import { useEffect, useRef } from 'react';
import { Instagram, Linkedin, Github, Mail, MapPin, Twitter } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '@/data/portfolio';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { KineticText } from '@/components/ui/KineticText';
import { ClipRevealImage } from '@/components/ui/ClipRevealImage';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { GrowthTimeline } from '@/components/ui/GrowthTimeline';
import { FloatingIcons } from '@/components/ui/FloatingIcons';

gsap.registerPlugin(ScrollTrigger);

const philosophicalQuotes = [
  { quote: "Every skill mastered is a tool for service, every project completed is a lesson learned.", author: "Personal Philosophy" },
  { quote: "Growth happens at the intersection of discipline and creativity.", author: "Daily Reminder" },
  { quote: "I examine my own path — questioning, learning, growing with every challenge.", author: "Core Belief" },
];

const coreValues = [
  { title: "Continuous Learning", description: "Every day presents an opportunity to learn something new and expand my capabilities." },
  { title: "Attention to Detail", description: "Excellence lies in the details — whether in spreadsheets or website designs." },
  { title: "Growth Partnership", description: "I believe in building relationships that foster mutual growth and success." },
  { title: "Creative Problem-Solving", description: "Finding innovative solutions to complex challenges is what drives me forward." },
];

export default function About() {
  const bioRef = useRef<HTMLDivElement>(null);
  const contactBoxRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero parallax: portrait drifts up, bio drifts down (counter-motion) ──
      gsap.to('.about-portrait-col', {
        y: -50,
        scrollTrigger: { trigger: '.about-portrait-col', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.about-bio-col', {
        y: 30,
        scrollTrigger: { trigger: '.about-bio-col', start: 'top bottom', end: 'bottom top', scrub: 1.3 },
      });

      // Hero section watermark parallax
      gsap.to('.about-watermark', {
        y: 80,
        scrollTrigger: { trigger: '.about-hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });

      // Hero light ray drift
      gsap.to('.about-light-ray', {
        y: 100, x: 30, scale: 1.2,
        scrollTrigger: { trigger: '.about-hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });

      // Biography paragraphs — alternating left/right slides
      if (bioRef.current) {
        const paragraphs = bioRef.current.querySelectorAll('.bio-paragraph');
        paragraphs.forEach((p, i) => {
          gsap.fromTo(p,
            { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
            {
              opacity: 1, x: 0,
              duration: 0.8, ease: 'back.out(1.7)',
              scrollTrigger: { trigger: p, start: 'top 85%', toggleActions: 'play none none reverse' },
            }
          );
        });
      }

      // Contact box slide up
      if (contactBoxRef.current) {
        gsap.fromTo(contactBoxRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: contactBoxRef.current, start: 'top 90%', toggleActions: 'play none none reverse' },
          }
        );
      }

      // Social links stagger
      if (socialRef.current) {
        const links = socialRef.current.querySelectorAll('a');
        gsap.fromTo(links,
          { opacity: 0, y: 20, scale: 0.8 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.5, ease: 'back.out(2)',
            stagger: 0.08,
            scrollTrigger: { trigger: socialRef.current, start: 'top 90%', toggleActions: 'play none none reverse' },
          }
        );
      }

      // ── Quotes section: scale-on-scroll cards with 3D rotation ──
      if (quotesRef.current) {
        const cards = quotesRef.current.querySelectorAll('.quote-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 50, scale: 0.85, rotateX: 8 },
          {
            opacity: 1, y: 0, scale: 1, rotateX: 0,
            duration: 0.8, ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: { trigger: quotesRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          }
        );
      }

      // ── Values: 3D flip entrance with multi-speed drift ──
      if (valuesRef.current) {
        const cards = valuesRef.current.querySelectorAll('.value-card');
        gsap.fromTo(cards,
          { opacity: 0, rotateY: 20, y: 40, scale: 0.85 },
          {
            opacity: 1, rotateY: 0, y: 0, scale: 1,
            duration: 0.9, ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: valuesRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          }
        );
        cards.forEach((card, i) => {
          gsap.to(card, {
            y: -10 * (i + 1),
            scrollTrigger: { trigger: valuesRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 + i * 0.3 },
          });
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <SEOHead
        title="About"
        description={`Learn about ${personalInfo.name}, ${personalInfo.tagline}. ${personalInfo.biography.split('\n\n')[0]}`}
        image={personalInfo.portraitImage}
      />
      
      <div className="min-h-screen">
        {/* Hero Section — Antimatter/Antigravity inspired */}
        <section className="about-hero relative py-24 md:py-32 px-6 lg:px-8 border-b border-border overflow-hidden">
          {/* Floating code icons */}
          <FloatingIcons className="z-[1]" count={16} />

          {/* Diagonal light ray */}
          <div
            className="about-light-ray absolute -left-[150px] -top-[80px] w-[600px] h-[700px] pointer-events-none z-0"
            style={{
              background: `conic-gradient(from 210deg at 25% 35%, transparent 0deg, hsl(var(--brand-sky) / 0.1) 20deg, hsl(var(--brand-sky) / 0.2) 35deg, hsl(var(--brand-sky) / 0.1) 50deg, transparent 65deg, transparent 360deg)`,
              filter: 'blur(50px)',
            }}
          />

          {/* Watermark */}
          <div className="about-watermark absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <span className="text-[15vw] font-bold tracking-tighter text-foreground/[0.03] whitespace-nowrap select-none">
              ABOUT
            </span>
          </div>

          <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
            <KineticText
              text="About Me"
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4"
              variant="chars"
              stagger={0.04}
              fromY={80}
              fromRotation={8}
              duration={0.9}
            />
            <KineticText
              text={personalInfo.tagline}
              as="p"
              className="text-lg md:text-xl text-muted-foreground font-light tracking-wide"
              variant="words"
              stagger={0.08}
              delay={0.4}
              fromY={30}
              fromRotation={0}
              duration={0.6}
            />
          </div>
        </section>

        {/* Portrait and Biography - Split Layout */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Portrait Image — Clip-path reveal */}
              <div className="about-portrait-col space-y-6">
                <ClipRevealImage
                  src={personalInfo.portraitImage}
                  alt={personalInfo.name}
                  className="aspect-[3/4] bg-muted border border-border"
                />
                
                {/* Social Links */}
                <div ref={socialRef} className="flex items-center gap-3">
                  {personalInfo.socialLinks.instagram && (
                    <a href={personalInfo.socialLinks.instagram} target="_blank" rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300" aria-label="Instagram"
                      style={{ opacity: 0 }}>
                      <Instagram className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.linkedin && (
                    <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300" aria-label="LinkedIn"
                      style={{ opacity: 0 }}>
                      <Linkedin className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.github && (
                    <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300" aria-label="GitHub"
                      style={{ opacity: 0 }}>
                      <Github className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.twitter && (
                    <a href={personalInfo.socialLinks.twitter} target="_blank" rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300" aria-label="Twitter"
                      style={{ opacity: 0 }}>
                      <Twitter className="size-5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Biography and Info */}
              <div className="about-bio-col space-y-8">
                <div className="space-y-3">
                  <KineticText
                    text={personalInfo.name}
                    as="h2"
                    className="text-4xl md:text-5xl font-bold tracking-wide"
                    variant="words"
                    stagger={0.1}
                    scrollTrigger
                    fromY={40}
                    duration={0.7}
                  />
                  <KineticText
                    text={personalInfo.roles.join(' • ')}
                    as="p"
                    className="text-xl text-muted-foreground font-light tracking-wide"
                    variant="words"
                    stagger={0.06}
                    scrollTrigger
                    delay={0.2}
                    fromY={20}
                    fromRotation={0}
                    duration={0.5}
                  />
                </div>

                <Separator />

                <div ref={bioRef} className="space-y-4">
                  {personalInfo.biography.split('\n\n').map((paragraph, index) => (
                    <p
                      key={index}
                      className="bio-paragraph text-base md:text-lg font-light leading-relaxed text-muted-foreground"
                      style={{ opacity: 0 }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div ref={contactBoxRef} className="pt-4 space-y-3 bg-card/50 rounded-xl p-4 border border-border/50" style={{ opacity: 0 }}>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="size-4 text-primary" />
                    <a href={`mailto:${personalInfo.email}`} className="text-foreground hover:text-primary transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="size-4 text-primary" />
                    <span className="text-foreground">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophical Quotes Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8 bg-card/30 border-y border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary font-medium mb-2 uppercase tracking-wider text-sm">Mindset</p>
              <KineticText text="Philosophy & Mindset" as="h2" className="text-3xl md:text-4xl font-light tracking-wide mb-4" variant="words" stagger={0.1} scrollTrigger fromY={50} duration={0.8} />
              <KineticText text="Principles that guide my professional journey" as="p" className="text-muted-foreground font-light" variant="words" stagger={0.05} scrollTrigger delay={0.2} fromY={20} fromRotation={0} duration={0.5} />
            </div>

            <div ref={quotesRef} className="grid md:grid-cols-3 gap-6">
              {philosophicalQuotes.map((item, index) => (
                <div key={index} className="quote-card" style={{ opacity: 0 }}>
                  <SpotlightCard className="h-full">
                    <p className="text-lg italic text-foreground mb-4 leading-relaxed">"{item.quote}"</p>
                    <p className="text-sm text-primary font-medium">— {item.author}</p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Growth Timeline Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary font-medium mb-2 uppercase tracking-wider text-sm">Timeline</p>
              <KineticText text="My Growth Journey" as="h2" className="text-3xl md:text-4xl font-light tracking-wide mb-4" variant="words" stagger={0.1} scrollTrigger fromY={50} duration={0.8} />
              <KineticText text="From market research to web development — each chapter has shaped who I am today" as="p" className="text-muted-foreground font-light max-w-2xl mx-auto" variant="words" stagger={0.03} scrollTrigger delay={0.2} fromY={20} fromRotation={0} duration={0.5} />
            </div>
            <GrowthTimeline />
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8 bg-card/30 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary font-medium mb-2 uppercase tracking-wider text-sm">Values</p>
              <KineticText text="Core Values" as="h2" className="text-3xl md:text-4xl font-light tracking-wide mb-4" variant="words" stagger={0.12} scrollTrigger fromY={50} duration={0.8} />
              <KineticText text="What I bring to every project and collaboration" as="p" className="text-muted-foreground font-light" variant="words" stagger={0.04} scrollTrigger delay={0.2} fromY={20} fromRotation={0} duration={0.5} />
            </div>

            <div ref={valuesRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '800px' }}>
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="value-card bg-card border border-border rounded-2xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
                  style={{ opacity: 0, transformStyle: 'preserve-3d' }}
                >
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="h-16" />
      </div>
    </>
  );
}
