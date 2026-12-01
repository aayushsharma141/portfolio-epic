import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { websiteProjects, socialMediaProjects } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  type: 'website' | 'social';
  title: string;
  coverImage: string;
  description: string;
  technologies?: string[];
  platforms?: string[];
  liveUrl?: string;
  features?: string[];
  outcome?: string;
}

function buildProjects(): ProjectItem[] {
  return [
    ...websiteProjects.map(p => ({
      id: p.id,
      type: 'website' as const,
      title: p.title,
      coverImage: p.coverImage,
      description: p.description,
      technologies: p.technologies,
      liveUrl: p.liveUrl,
      features: p.features,
      outcome: p.outcome,
    })),
    ...socialMediaProjects.map(p => ({
      id: `sm-${p.id}`,
      type: 'social' as const,
      title: p.brandName,
      coverImage: p.coverImage,
      description: p.description,
      platforms: p.platforms,
    })),
  ];
}

/**
 * Pinned scrollytelling Projects section.
 * Each project card is revealed and expanded as the user scrolls through the pinned viewport.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const allProjects = useRef(buildProjects()).current;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (!pinnedRef.current || !sectionRef.current) return;

      const cards = pinnedRef.current.querySelectorAll<HTMLDivElement>('.story-card');
      const totalCards = cards.length;

      // Set initial states — first card visible, rest hidden below
      cards.forEach((card, i) => {
        gsap.set(card, {
          opacity: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 80,
          scale: i === 0 ? 1 : 0.92,
        });
      });

      // Create a master timeline scrubbed by scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalCards * 100}%`,
          pin: pinnedRef.current,
          scrub: 0.8,
          onUpdate: (self) => {
            const idx = Math.min(
              Math.floor(self.progress * totalCards),
              totalCards - 1
            );
            setActiveIndex((current) => current === idx ? current : idx);
          },
        },
      });

      // Animate transitions between cards
      for (let i = 0; i < totalCards - 1; i++) {
        // Exit current card
        tl.to(cards[i], {
          opacity: 0,
          scale: 0.85,
          y: -60,
          duration: 0.4,
          ease: 'power2.in',
        });
        // Enter next card
        tl.fromTo(
          cards[i + 1],
          { opacity: 0, y: 80, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power2.out' },
          '<0.15'
        );
        // Hold for reading
        tl.to({}, { duration: 0.3 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [allProjects.length, prefersReducedMotion]);

  return (
    <section
      id="projects"
      className="relative bg-brand-dark"
      ref={sectionRef}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-sky/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-sky/3 rounded-full blur-[100px]" />
      </div>

      {/* Pinned viewport */}
      <div ref={pinnedRef} className="min-h-screen flex flex-col justify-center py-20 relative">
        <div className="container-custom relative">
          {/* Header */}
          <div className="mb-12 md:mb-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-brand-sky font-medium mb-3 uppercase tracking-wider text-sm">
                  Featured Work
                </p>
                <KineticText
                  text="Projects & Creations"
                  as="h2"
                  className="text-3xl md:text-4xl lg:text-5xl font-bold"
                  variant="words"
                  stagger={0.12}
                  scrollTrigger
                  fromY={50}
                  duration={0.8}
                />
              </div>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-brand-sky/30 hover:bg-brand-sky/10 hover:border-brand-sky/50 self-start md:self-auto"
              >
                <Link to="/portfolio">
                  View All
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Stacked cards container */}
          <div className={prefersReducedMotion ? 'relative space-y-8' : 'relative min-h-[500px] md:min-h-[550px]'}>
            {allProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                total={allProjects.length}
                isActive={index === activeIndex}
                reducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-3 mt-10">
            {allProjects.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIndex
                    ? 'w-8 bg-brand-sky'
                    : 'w-1.5 bg-brand-sky/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Individual Card ─── */

function ProjectCard({
  project,
  index,
  total,
  isActive,
  reducedMotion,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isAvailable = reducedMotion || isActive;

  useEffect(() => {
    cardRef.current?.toggleAttribute('inert', !isAvailable);
  }, [isAvailable]);

  return (
    <div
      ref={cardRef}
      className={reducedMotion ? 'story-card relative' : 'story-card absolute inset-0'}
      aria-hidden={!isAvailable}
      style={{
        opacity: reducedMotion || index === 0 ? 1 : 0,
        pointerEvents: isAvailable ? 'auto' : 'none',
      }}
    >
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center h-full">
        {/* Image side */}
        <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/70 via-brand-dark/30 to-transparent" />

          {/* Large index number */}
          <div className="absolute top-6 left-6">
            <span className="text-7xl md:text-8xl font-bold bg-gradient-to-br from-brand-sky via-brand-sky/60 to-transparent bg-clip-text text-transparent">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Type badge */}
          <div className="absolute top-6 right-6">
            <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-brand-sky/20 text-brand-sky border border-brand-sky/30 backdrop-blur-sm">
              {project.type === 'website' ? 'Website' : 'Social Media'}
            </span>
          </div>
        </div>

        {/* Content side */}
        <div className="space-y-6">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg">
            {project.description}
          </p>

          {/* Features list (website projects) */}
          {project.features && project.features.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {project.features.slice(0, 4).map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand-sky" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {/* Outcome */}
          {project.outcome && (
            <p className="text-sm text-brand-sky/80 italic">"{project.outcome}"</p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {(project.technologies ?? project.platforms ?? []).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-brand-sky/10 text-brand-sky/80 border border-brand-sky/20"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action links */}
          <div className="flex gap-4 pt-2">
            {project.type === 'website' && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-sky text-brand-dark font-medium text-sm hover:scale-105 transition-transform"
              >
                <ExternalLink className="size-4" />
                Visit Live Site
              </a>
            )}
            {project.type === 'social' && (
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-sky text-brand-dark font-medium text-sm hover:scale-105 transition-transform"
              >
                <Instagram className="size-4" />
                Discuss a similar project
              </Link>
            )}
          </div>

          {/* Pagination hint */}
          <p className="text-xs text-muted-foreground/50 pt-4">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — Scroll to explore
          </p>
        </div>
      </div>
    </div>
  );
}
