import { useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { websiteProjects, socialMediaProjects } from '@/data/portfolio';
import { KineticText } from '@/components/ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal scrolling case studies with GSAP ScrollTrigger staggered card reveals
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const allProjects = [
    ...websiteProjects.map(p => ({ ...p, type: 'website' as const })),
    ...socialMediaProjects.map(p => ({ 
      ...p, 
      type: 'social' as const,
      title: p.brandName,
      coverImage: p.coverImage,
    })),
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.project-card');
        gsap.fromTo(cards,
          { opacity: 0, x: 80, rotateY: 8 },
          {
            opacity: 1, x: 0, rotateY: 0,
            duration: 0.8, ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-brand-dark" ref={sectionRef}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-sky/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-sky/3 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-brand-sky font-medium mb-3 uppercase tracking-wider text-sm">Featured Work</p>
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
              <p className="mt-4 text-muted-foreground max-w-xl">
                From websites to social media management — every project tells a story of growth and creativity.
              </p>
            </div>
            <Button asChild variant="outline" size="lg" className="rounded-full border-brand-sky/30 hover:bg-brand-sky/10 hover:border-brand-sky/50 self-start md:self-auto">
              <Link to="/portfolio">
                View All
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Horizontal Scrolling Case Studies */}
        <div 
          ref={cardsRef}
          className="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x snap-mandatory -mx-4 px-4 md:-mx-0 md:px-0"
          style={{ scrollBehavior: 'smooth', perspective: '800px' }}
        >
          {allProjects.map((project, index) => (
            <div
              key={project.id}
              className="project-card flex-shrink-0 w-[340px] md:w-[400px] lg:w-[450px] snap-start"
              style={{ opacity: 0 }}
            >
              <div className="group relative h-full rounded-2xl overflow-hidden bg-card border border-border/30 hover:border-brand-sky/40 transition-all duration-500">
                {/* Large Number Index */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-brand-sky via-brand-sky/70 to-transparent bg-clip-text text-transparent opacity-80 group-hover:opacity-100 transition-opacity">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  
                  {/* Type badge */}
                  <div className="absolute top-6 right-6 z-10">
                    <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-brand-sky/20 text-brand-sky border border-brand-sky/30 backdrop-blur-sm">
                      {project.type === 'website' ? 'Website' : 'Social Media'}
                    </span>
                  </div>

                  {/* Hover overlay with link */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="flex gap-3">
                      {project.type === 'website' && 'liveUrl' in project && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-4 rounded-full bg-brand-sky text-brand-dark hover:scale-110 transition-transform shadow-lg shadow-brand-sky/30"
                        >
                          <ExternalLink className="size-5" />
                        </a>
                      )}
                      {project.type === 'social' && (
                        <a
                          href="https://instagram.com/prammorealty"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-4 rounded-full bg-brand-sky text-brand-dark hover:scale-110 transition-transform shadow-lg shadow-brand-sky/30"
                        >
                          <Instagram className="size-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-sky transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  {'technologies' in project && project.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs rounded-full bg-brand-sky/10 text-brand-sky/80 border border-brand-sky/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {'platforms' in project && project.platforms && (
                    <div className="flex flex-wrap gap-2">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="px-2.5 py-1 text-xs rounded-full bg-brand-sky/10 text-brand-sky/80 border border-brand-sky/20"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 -z-10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl bg-brand-sky/10" />
                </div>

                {/* Bottom border glow on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-sky to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint for mobile */}
        <div className="flex justify-center mt-6 md:hidden">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Swipe to explore</span>
            <ArrowRight className="size-4 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
