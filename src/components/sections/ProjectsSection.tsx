import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Code, Globe, Instagram, TrendingUp, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { websiteProjects, socialMediaProjects } from '@/data/portfolio';
import { cn } from '@/lib/utils';

type TabType = 'all' | 'websites' | 'social';

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const tabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'websites', label: 'Websites' },
    { id: 'social', label: 'Social Media' },
  ];

  const showWebsites = activeTab === 'all' || activeTab === 'websites';
  const showSocial = activeTab === 'all' || activeTab === 'social';

  return (
    <section id="projects" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium mb-2">My Work</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A showcase of websites I've built and social media accounts I manage.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50'
              )}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Website Projects */}
        {showWebsites && websiteProjects.length > 0 && (
          <div className="mb-12">
            {activeTab === 'all' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                className="flex items-center gap-2 mb-6"
              >
                <Globe className="size-5 text-primary" />
                <h3 className="text-xl font-semibold">Websites</h3>
              </motion.div>
            )}
            <div className="grid md:grid-cols-2 gap-8">
              {websiteProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                    
                    {/* Overlay on hover */}
                    {project.liveUrl && (
                      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => window.open(project.liveUrl, '_blank')}
                        >
                          <ExternalLink className="size-4 mr-2" />
                          View Live
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-sm text-primary font-medium">{project.clientName}</p>
                      <h3 className="text-xl font-semibold mt-1">{project.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground text-sm">{project.description}</p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Outcome */}
                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Code className="size-4 text-primary" />
                        <p className="text-sm font-medium">{project.outcome}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Social Media Projects */}
        {showSocial && socialMediaProjects.length > 0 && (
          <div>
            {activeTab === 'all' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                className="flex items-center gap-2 mb-6"
              >
                <Instagram className="size-5 text-primary" />
                <h3 className="text-xl font-semibold">Social Media</h3>
              </motion.div>
            )}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialMediaProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.coverImage}
                      alt={project.brandName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                        {project.industry}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold">{project.brandName}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>

                    {/* Results */}
                    <div className="grid grid-cols-2 gap-3">
                      {project.results.slice(0, 4).map((result, idx) => (
                        <div key={idx} className="text-center p-2 bg-secondary/50 rounded-lg">
                          <p className="text-lg font-bold text-primary">{result.value}</p>
                          <p className="text-xs text-muted-foreground">{result.metric}</p>
                        </div>
                      ))}
                    </div>

                    {/* Platforms */}
                    <div className="flex flex-wrap gap-2">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>

                    {/* Testimonial */}
                    {project.testimonial && (
                      <div className="pt-4 border-t border-border">
                        <div className="flex items-start gap-2">
                          <Quote className="size-4 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-sm italic text-muted-foreground">
                              "{project.testimonial.quote}"
                            </p>
                            <p className="text-xs mt-2 font-medium">
                              — {project.testimonial.author}, {project.testimonial.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
