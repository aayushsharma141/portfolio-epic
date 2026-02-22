import { SEOHead } from '@/components/seo/SEOHead';
import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { Instagram, Globe, Palette, FileText } from 'lucide-react';
import { websiteProjects, socialMediaProjects, templates } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';
import { Button } from '@/components/ui/button';
import { GradientCard } from '@/components/ui/gradient-card';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, Flip);

type FilterType = 'all' | 'websites' | 'social' | 'templates';

const filterOptions: { value: FilterType; label: string; icon: typeof Globe }[] = [
  { value: 'all', label: 'All Work', icon: Palette },
  { value: 'websites', label: 'Websites', icon: Globe },
  { value: 'social', label: 'Social Media', icon: Instagram },
  { value: 'templates', label: 'Templates', icon: FileText },
];

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const showWebsites = filter === 'all' || filter === 'websites';
  const showSocial = filter === 'all' || filter === 'social';
  const showTemplates = filter === 'all' || filter === 'templates';

  // GSAP ScrollTrigger for section headers and card entrances
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Parallax on hero background orbs
      gsap.to('.portfolio-orb-1', {
        y: -120,
        x: 30,
        scrollTrigger: {
          trigger: '.portfolio-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to('.portfolio-orb-2', {
        y: -80,
        x: -40,
        scrollTrigger: {
          trigger: '.portfolio-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Hero subtitle, description, filters entrance
      gsap.fromTo('.portfolio-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.1, ease: 'power2.out' }
      );
      gsap.fromTo('.portfolio-description',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'power2.out' }
      );
      gsap.fromTo('.portfolio-filters',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.7, ease: 'power2.out' }
      );

      // Section headers — staggered GSAP reveal
      gsap.utils.toArray<HTMLElement>('.portfolio-section-header').forEach((header) => {
        gsap.fromTo(header,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Card entrances — staggered per section
      gsap.utils.toArray<HTMLElement>('.portfolio-card-grid').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('.portfolio-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 50, rotateY: 8 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.7,
            ease: 'back.out(1.4)',
            stagger: 0.12,
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [filter]);

  // GSAP Flip for filter transitions
  const handleFilterChange = useCallback((newFilter: FilterType) => {
    if (newFilter === filter) return;
    const grid = gridRef.current;
    if (!grid) {
      setFilter(newFilter);
      return;
    }

    // Capture current state of all cards
    const cards = grid.querySelectorAll<HTMLElement>('.flip-card');
    const state = Flip.getState(cards);

    // Update filter (causes re-render)
    setFilter(newFilter);

    // After React re-renders, animate from old state to new
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const newCards = grid.querySelectorAll<HTMLElement>('.flip-card');
        Flip.from(state, {
          targets: newCards,
          duration: 0.6,
          ease: 'power2.inOut',
          stagger: 0.05,
          scale: true,
          absolute: true,
          onEnter: (elements) =>
            gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 }),
          onLeave: (elements) =>
            gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.3 }),
        });
      });
    });
  }, [filter]);

  return (
    <>
      <SEOHead 
        title="Portfolio | Aayush Sharma"
        description="Explore my complete portfolio featuring websites, social media management, and creative templates. Each project represents a chapter in my journey of growth."
      />
      
      <div className="min-h-screen" ref={containerRef}>
        {/* Hero Section with scroll-scrubbed parallax orbs */}
        <section className="portfolio-hero relative py-24 md:py-32 px-6 lg:px-8 border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="portfolio-orb-1 absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="portfolio-orb-2 absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-7xl mx-auto text-center relative">
            <p className="text-primary font-medium mb-4 uppercase tracking-wider text-sm opacity-0 portfolio-subtitle">My Work</p>
            
            <KineticText
              text="Creative"
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
              variant="chars"
              stagger={0.03}
              duration={0.7}
            />
            <KineticText
              text="Portfolio"
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight gradient-text mt-1"
              variant="chars"
              stagger={0.03}
              delay={0.3}
              duration={0.7}
            />
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mt-6 opacity-0 portfolio-description">
              A collection of projects that represent my journey — from websites to social media management.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-10 opacity-0 portfolio-filters">
              {filterOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <Button
                    key={option.value}
                    variant={filter === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange(option.value)}
                    className={cn(
                      "rounded-full gap-2 transition-all duration-300",
                      filter === option.value && "glow-effect-subtle scale-105"
                    )}
                  >
                    <Icon className="size-4" />
                    {option.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Unified card grid for Flip transitions */}
        <div ref={gridRef}>
          {/* Websites Section */}
          {showWebsites && websiteProjects.length > 0 && (
            <section className="section-padding">
              <div className="container-custom">
                <div className="portfolio-section-header mb-12 flex items-center gap-3" style={{ opacity: 0 }}>
                  <Globe className="size-7 text-primary" />
                  <KineticText
                    text="Website Projects"
                    as="h2"
                    className="text-2xl md:text-3xl font-bold"
                    variant="words"
                    scrollTrigger
                    stagger={0.08}
                    fromY={30}
                  />
                </div>

                <div className="portfolio-card-grid grid md:grid-cols-2 gap-8">
                  {websiteProjects.map((project) => (
                    <div
                      key={`website-${project.id}`}
                      className="portfolio-card flip-card"
                      data-flip-id={`website-${project.id}`}
                      style={{ opacity: 0, perspective: '800px' }}
                    >
                      <GradientCard
                        title={project.title}
                        description={project.description}
                        coverImage={project.coverImage}
                        category={project.clientName}
                        technologies={project.technologies}
                        link={project.liveUrl}
                        linkText="Visit Website"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Social Media Section */}
          {showSocial && socialMediaProjects.length > 0 && (
            <section className={cn("section-padding", showWebsites && "pt-0")}>
              <div className="container-custom">
                <div className="portfolio-section-header mb-12 flex items-center gap-3" style={{ opacity: 0 }}>
                  <Instagram className="size-7 text-primary" />
                  <KineticText
                    text="Social Media Management"
                    as="h2"
                    className="text-2xl md:text-3xl font-bold"
                    variant="words"
                    scrollTrigger
                    stagger={0.08}
                    fromY={30}
                  />
                </div>

                <div className="portfolio-card-grid grid md:grid-cols-2 gap-8">
                  {socialMediaProjects.map((project) => (
                    <div
                      key={`social-${project.id}`}
                      className="portfolio-card flip-card"
                      data-flip-id={`social-${project.id}`}
                      style={{ opacity: 0, perspective: '800px' }}
                    >
                      <GradientCard
                        title={project.brandName}
                        description={project.description}
                        coverImage={project.coverImage}
                        category={project.industry}
                        metrics={project.results.map(r => ({ label: r.metric, value: r.value }))}
                        technologies={project.platforms}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Templates Section */}
          {showTemplates && templates.length > 0 && (
            <section className={cn("section-padding bg-secondary/30", (showWebsites || showSocial) && "pt-0")}>
              <div className="container-custom">
                <div className="portfolio-section-header mb-12 flex items-center gap-3" style={{ opacity: 0 }}>
                  <FileText className="size-7 text-primary" />
                  <KineticText
                    text="Templates & Tools"
                    as="h2"
                    className="text-2xl md:text-3xl font-bold"
                    variant="words"
                    scrollTrigger
                    stagger={0.08}
                    fromY={30}
                  />
                </div>

                <div className="portfolio-card-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {templates.map((template) => (
                    <div
                      key={`template-${template.id}`}
                      className="portfolio-card flip-card"
                      data-flip-id={`template-${template.id}`}
                      style={{ opacity: 0, perspective: '800px' }}
                    >
                      <GradientCard
                        title={template.title}
                        description={template.description}
                        coverImage={template.coverImage}
                        category={template.category}
                        link={template.previewUrl !== '#' ? template.previewUrl : undefined}
                        linkText="Preview"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Bottom spacing */}
        <div className="h-24" />
      </div>
    </>
  );
}
