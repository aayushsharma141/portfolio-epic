import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Users, Eye, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { socialMediaProjects } from '@/data/portfolio';

export function SocialMediaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="social-media" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-2">Social Media Management</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Brands I've <span className="gradient-text">Transformed</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Strategic social media management that drives engagement, builds communities, and delivers measurable results.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialMediaProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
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

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button asChild>
            <Link to="/portfolio">
              View All Case Studies
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
