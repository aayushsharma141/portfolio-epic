import { SEOHead } from '@/components/seo/SEOHead';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Instagram, Globe, Palette, FileText } from 'lucide-react';
import { websiteProjects, socialMediaProjects, templates } from '@/data/portfolio';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Button } from '@/components/ui/button';
import { GradientCard } from '@/components/ui/gradient-card';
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

        {/* Websites Section - Using GradientCard */}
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
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Social Media Section - Using GradientCard */}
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
                  >
                    <GradientCard
                      title={project.brandName}
                      description={project.description}
                      coverImage={project.coverImage}
                      category={project.industry}
                      metrics={project.results.map(r => ({ label: r.metric, value: r.value }))}
                      technologies={project.platforms}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Templates Section - Using GradientCard */}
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
                  >
                    <GradientCard
                      title={template.title}
                      description={template.description}
                      coverImage={template.coverImage}
                      category={template.category}
                      link={template.previewUrl !== '#' ? template.previewUrl : undefined}
                      linkText="Preview"
                    />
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
