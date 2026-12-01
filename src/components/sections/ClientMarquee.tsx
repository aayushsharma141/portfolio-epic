import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Marquee } from '@/components/ui/marquee';
import { KineticText } from '@/components/ui/KineticText';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

const toolsRow1 = [
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'MS Excel', icon: '📊' },
  { name: 'Tally', icon: '📈' },
  { name: 'Canva', icon: '🖼️' },
];

const toolsRow2 = [
  { name: 'Google Workspace', icon: '☁️' },
  { name: 'VS Code', icon: '💻' },
  { name: 'WhatsApp Business', icon: '💬' },
  { name: 'MS Word', icon: '📝' },
  { name: 'Email Marketing', icon: '📧' },
  { name: 'Framer Motion', icon: '🎬' },
];

function ToolCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-brand-sky/30 hover:bg-card/80 transition-all duration-300 group cursor-default">
      <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-300">{icon}</span>
      <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">{name}</span>
    </div>
  );
}

export function ClientMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      // ── Counter-motion: rows slide in from opposite sides ──
      [row1Ref.current, row2Ref.current].forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { opacity: 0, x: i === 0 ? -80 : 80, scale: 0.95 },
          {
            opacity: 1, x: 0, scale: 1,
            duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          }
        );
        // ── Parallax: rows drift in opposite directions ──
        gsap.to(el, {
          x: i === 0 ? -30 : 30,
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="py-16 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-sky/[0.02] to-transparent pointer-events-none" />
      
      <div className="container-custom mb-8">
        <div className="text-center">
          <p className="text-brand-sky font-medium text-sm uppercase tracking-wider mb-2">Tools & Technologies</p>
          <KineticText
            text="Tech Stack I Work With"
            as="h3"
            className="text-2xl md:text-3xl font-semibold"
            variant="words"
            stagger={0.1}
            scrollTrigger
            fromY={40}
            duration={0.7}
          />
        </div>
      </div>

      <div ref={row1Ref}>
        <Marquee pauseOnHover className="[--duration:35s] mb-4">
          {toolsRow1.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Marquee>
      </div>

      <div ref={row2Ref}>
        <Marquee reverse pauseOnHover className="[--duration:40s]">
          {toolsRow2.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Marquee>
      </div>

      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
    </section>
  );
}
