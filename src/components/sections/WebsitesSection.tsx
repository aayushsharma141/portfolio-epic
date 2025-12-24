import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Code, ArrowRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { websiteProjects } from '@/data/portfolio';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

// Sample before/after data for redesign showcase
const redesignShowcase = [
  {
    beforeImage: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
    title: 'Interior Design Website Transformation',
    description: 'Modernized the website with a clean, elegant design showcasing project portfolios'
  }
];

export function WebsitesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showRedesign, setShowRedesign] = useState(false);

  return (
    <section id="websites" className="section-padding" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-primary font-medium mb-2">Web Development</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Websites I've <span className="gradient-text">Created</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Custom websites and web applications built with modern technologies for businesses of all sizes.
          </p>
        </ScrollReveal>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-secondary rounded-full p-1">
            <button
              onClick={() => setShowRedesign(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                !showRedesign 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              <Code className="size-4" />
              Projects
            </button>
            <button
              onClick={() => setShowRedesign(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                showRedesign 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              <Layers className="size-4" />
              Before/After
            </button>
          </div>
        </div>

        {showRedesign ? (
          /* Before/After Redesign Showcase */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <BeforeAfterSlider
              beforeImage={redesignShowcase[0].beforeImage}
              afterImage={redesignShowcase[0].afterImage}
              title={redesignShowcase[0].title}
              description={redesignShowcase[0].description}
              beforeLabel="Before Redesign"
              afterLabel="After Redesign"
            />
          </motion.div>
        ) : (
          /* Projects Grid */
          <div className="grid md:grid-cols-2 gap-8">
            {websiteProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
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
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  >
                    {project.liveUrl && (
                      <Button 
                        variant="secondary" 
                        size="sm"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="size-4 mr-2" />
                          View Live
                        </a>
                      </Button>
                    )}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-primary font-medium">{project.clientName}</p>
                    <h3 className="text-xl font-semibold mt-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-2 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {tech}
                      </motion.span>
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
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button asChild variant="outline">
            <Link to="/portfolio">
              See All Projects
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
