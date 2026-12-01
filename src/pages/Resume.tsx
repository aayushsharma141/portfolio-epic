import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Award, Printer } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { KineticText } from '@/components/ui/KineticText';
import { ShinyButton } from '@/components/ui/shiny-button';
import { DrawingTimeline } from '@/components/ui/DrawingTimeline';
import { ResumeScrollProgress } from '@/components/ui/ResumeScrollProgress';
import { FloatingIcons } from '@/components/ui/FloatingIcons';
import { workExperience, education, certifications, tools, personalInfo } from '@/data/portfolio';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export default function Resume() {
  const pageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      // Hero subtitle + button entrance
      gsap.fromTo('.resume-hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power3.out' });
      gsap.fromTo('.resume-hero-btn', { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 0.7, ease: 'back.out(1.7)' });

      // Hero watermark parallax
      gsap.to('.resume-watermark', {
        y: 80,
        scrollTrigger: { trigger: '.resume-hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });

      // Hero light ray
      gsap.to('.resume-light-ray', {
        y: 100, x: -30, scale: 1.2,
        scrollTrigger: { trigger: '.resume-hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });

      // ── Counter-motion: experience column drifts up, sidebar drifts down ──
      gsap.to('#resume-experience', {
        y: -30,
        scrollTrigger: { trigger: '#resume-experience', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.resume-sidebar', {
        y: 20,
        scrollTrigger: { trigger: '.resume-sidebar', start: 'top bottom', end: 'bottom top', scrub: 1.3 },
      });

      // ── Scale-on-scroll: work cards ──
      gsap.fromTo('.resume-job-card',
        { opacity: 0, y: 50, rotateX: 10, scale: 0.9 },
        { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '#resume-experience', start: 'top 75%', toggleActions: 'play none none reverse' } }
      );

      // Section icons
      gsap.utils.toArray<HTMLElement>('.resume-section-icon').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, scale: 0, rotate: -45 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' } });
      });

      // Education cards
      gsap.fromTo('.resume-edu-card',
        { opacity: 0, x: 60, scale: 0.9 },
        { opacity: 1, x: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '#resume-education', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );

      // Framer Motion owns hover transforms on these badges; GSAP only fades them in.
      gsap.fromTo('.resume-cert-badge',
        { opacity: 0 },
        { opacity: 1, duration: 0.5, stagger: { each: 0.06, from: 'center' }, ease: 'power2.out',
          scrollTrigger: { trigger: '#resume-certifications', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );

      // Tools
      gsap.fromTo('.resume-tool-badge',
        { opacity: 0 },
        { opacity: 1, duration: 0.4, stagger: { each: 0.04, from: 'start' }, ease: 'power2.out',
          scrollTrigger: { trigger: '#resume-tools', start: 'top 85%', toggleActions: 'play none none reverse' } }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <SEOHead title="Resume | Aayush Sharma" description="View Aayush Sharma's professional resume, work experience, education, and skills." />
      
      <ResumeScrollProgress />

      <div ref={pageRef} id="resume-container" className="min-h-screen pt-24 pb-16">
        <div className="container-custom">
          {/* ── Hero — Antigravity/Antimatter inspired ── */}
          <div className="resume-hero relative text-center mb-16 overflow-hidden py-8">
            {/* Floating code icons */}
            <FloatingIcons className="z-[1]" count={12} />

            {/* Diagonal light ray */}
            <div
              className="resume-light-ray absolute -left-[120px] -top-[60px] w-[450px] h-[500px] pointer-events-none z-0"
              style={{
                background: `conic-gradient(from 200deg at 30% 40%, transparent 0deg, hsl(var(--brand-sky) / 0.08) 15deg, hsl(var(--brand-sky) / 0.15) 30deg, hsl(var(--brand-sky) / 0.08) 45deg, transparent 60deg, transparent 360deg)`,
                filter: 'blur(40px)',
              }}
            />

            {/* Watermark */}
            <div className="resume-watermark absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <span className="text-[14vw] font-bold tracking-tighter text-foreground/[0.03] whitespace-nowrap select-none">
                RESUME
              </span>
            </div>

            <div className="relative z-10">
              <KineticText
                text="My Resume"
                as="h1"
                variant="chars"
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
                stagger={0.04}
                duration={0.9}
              />
              <p className="resume-hero-sub text-muted-foreground max-w-2xl mx-auto mb-8">
                {personalInfo.tagline}
              </p>
              <div className="resume-hero-btn inline-block">
                <ShinyButton type="button" onClick={() => window.print()}>
                  <Printer className="size-5" />
                  Print or Save as PDF
                </ShinyButton>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8" style={{ perspective: '800px' }}>
            {/* ── Work Experience ── */}
            <div id="resume-experience" className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="resume-section-icon p-3 rounded-xl bg-primary/10">
                  <Briefcase className="size-6 text-primary" />
                </div>
                <KineticText text="Work Experience" as="h2" variant="words" className="text-2xl font-semibold" scrollTrigger stagger={0.08} />
              </div>

              <div className="relative pl-8">
                <DrawingTimeline itemCount={workExperience.length} />
                <div className="space-y-6">
                  {workExperience.map((job) => (
                    <div key={job.id} className="resume-job-card bg-card p-6 rounded-xl border border-border hover:border-primary/40 transition-colors" style={{ perspective: '600px' }}>
                      <div className="flex flex-wrap justify-between gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <span className="text-sm text-primary font-medium">{job.startDate} – {job.endDate}</span>
                      </div>
                      <p className="text-muted-foreground mb-3">{job.company} • {job.location}</p>
                      <p className="text-sm mb-3">{job.description}</p>
                      <ul className="space-y-1">
                        {job.achievements.map((a, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground">• {a}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Sidebar ── */}
            <div className="resume-sidebar space-y-10">
              <div id="resume-education">
                <div className="flex items-center gap-3 mb-6">
                  <div className="resume-section-icon p-3 rounded-xl bg-primary/10">
                    <GraduationCap className="size-6 text-primary" />
                  </div>
                  <KineticText text="Education" as="h2" variant="words" className="text-xl font-semibold" scrollTrigger />
                </div>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="resume-edu-card bg-card p-4 rounded-xl border border-border hover:border-primary/40 transition-colors">
                      <p className="text-sm text-primary mb-1 font-medium">{edu.startYear} – {edu.endYear}</p>
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="resume-certifications">
                <div className="flex items-center gap-3 mb-6">
                  <div className="resume-section-icon p-3 rounded-xl bg-primary/10">
                    <Award className="size-6 text-primary" />
                  </div>
                  <KineticText text="Certifications" as="h2" variant="words" className="text-xl font-semibold" scrollTrigger />
                </div>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <motion.span key={cert.id} className="resume-cert-badge px-4 py-2.5 bg-secondary rounded-xl text-sm font-medium border border-border hover:border-primary/50 hover:bg-primary/10 cursor-default transition-colors" whileHover={{ scale: 1.08, y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
                      {cert.name}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div id="resume-tools">
                <KineticText text="Tools & Technologies" as="h2" variant="words" className="text-xl font-semibold mb-4" scrollTrigger />
                <div className="flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <motion.span key={t.name} className="resume-tool-badge px-3 py-1.5 bg-muted rounded-lg text-sm hover:bg-primary/10 cursor-default transition-colors" whileHover={{ scale: 1.1, rotate: 3 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
                      {t.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
