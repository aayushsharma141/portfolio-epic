import { SEOHead } from '@/components/seo/SEOHead';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Instagram, Globe, Palette, FileText } from 'lucide-react';
import { websiteProjects, socialMediaProjects, templates } from '@/data/portfolio';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'websites' | 'social' | 'templates';

const filterOptions: { value: FilterType; label: string; icon: typeof Globe }[] = [
  { value: 'all', label: 'All Work', icon: Palette },
  { value: 'websites', label: 'Websites', icon: Globe },
  { value: 'social', label: 'Social Media', icon: Instagram },
  { value: 'templates', label: 'Templates', icon: FileText },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState<FilterType>('all');

  const showWebsites = filter === 'all' || filter === 'websites';
  const showSocial = filter === 'all' || filter === 'social';
  const showTemplates = filter === 'all' || filter === 'templates';

  return (
    <>
      <SEOHead 
        title="Portfolio | Aayush Sharma"
        description="Explore my complete portfolio featuring websites, social media management, and creative templates. Each project represents a chapter in my journey of growth."
      />
      
      <div className="min-h-screen" ref={ref}>
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 px-6 lg:px-8 border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-7xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-primary font-medium mb-4 uppercase tracking-wider text-sm">My Work</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                Creative
                <span className="block gradient-text">Portfolio</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                A collection of projects that represent my journey — from websites to social media management.
              </p>
            </motion.div>

            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-2 mt-10"
            >
              {filterOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <Button
                    key={option.value}
                    variant={filter === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      "rounded-full gap-2",
                      filter === option.value && "glow-effect-subtle"
                    )}
                  >
                    <Icon className="size-4" />
                    {option.label}
                  </Button>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Websites Section */}
        {showWebsites && websiteProjects.length > 0 && (
          <section className="section-padding">
            <div className="container-custom">
              <ScrollReveal className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <Globe className="size-7 text-primary" />
                  Website Projects
                </h2>
              </ScrollReveal>

              <div className="grid md:grid-cols-2 gap-8">
                {websiteProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="group relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                      
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute top-4 right-4 p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                        >
                          <ExternalLink className="size-5" />
                        </a>
                      )}
                    </div>

                    <div className="p-8">
                      <p className="text-primary text-sm font-medium mb-2">{project.clientName}</p>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {project.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-6">
                        {project.features.slice(0, 4).map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Social Media Section */}
        {showSocial && socialMediaProjects.length > 0 && (
          <section className={cn("section-padding", showWebsites && "pt-0")}>
            <div className="container-custom">
              <ScrollReveal className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <Instagram className="size-7 text-primary" />
                  Social Media Management
                </h2>
              </ScrollReveal>

              <div className="grid md:grid-cols-2 gap-8">
                {socialMediaProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="group relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={project.coverImage}
                        alt={project.brandName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                    </div>

                    <div className="p-8">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary">
                          {project.industry}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {project.brandName}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {project.description}
                      </p>

                      {/* Results */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {project.results.map((result, i) => (
                          <div key={i} className="text-center p-3 rounded-xl bg-secondary/50">
                            <p className="font-bold text-primary">{result.value}</p>
                            <p className="text-xs text-muted-foreground">{result.metric}</p>
                          </div>
                        ))}
                      </div>

                      {/* Platforms */}
                      <div className="flex flex-wrap gap-2">
                        {project.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Templates Section */}
        {showTemplates && templates.length > 0 && (
          <section className={cn("section-padding bg-secondary/30", (showWebsites || showSocial) && "pt-0")}>
            <div className="container-custom">
              <ScrollReveal className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                  <FileText className="size-7 text-primary" />
                  Templates & Tools
                </h2>
              </ScrollReveal>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={template.coverImage}
                        alt={template.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      
                      <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-full bg-card/80 backdrop-blur-sm capitalize">
                        {template.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                        {template.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {template.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Bottom spacing */}
        <div className="h-24" />
      </div>
    </>
  );
}
