import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, ExternalLink, Palette, Layout, Share2, Presentation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { templates } from '@/data/portfolio';

const categoryIcons = {
  canva: Palette,
  web: Layout,
  social: Share2,
  presentation: Presentation,
};

const categoryLabels = {
  canva: 'Canva Template',
  web: 'Web Template',
  social: 'Social Media',
  presentation: 'Presentation',
};

const isAvailableLink = (url?: string) => Boolean(url && url !== '#');

export function TemplatesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="templates" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-2">Design Library</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Templates & <span className="gradient-text">Resources</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Premium templates I've designed for social media, presentations, and web projects.
          </p>
        </motion.div>

        {/* Templates Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => {
            const Icon = categoryIcons[template.category];
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={template.coverImage}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                      <Icon className="size-3.5" />
                      {categoryLabels[template.category]}
                    </span>
                  </div>

                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-lg">{template.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {isAvailableLink(template.previewUrl) && (
                      <Button asChild size="sm" variant="outline">
                        <a href={template.previewUrl} target="_blank" rel="noopener noreferrer">
                          Preview <ExternalLink className="ml-2 size-4" />
                        </a>
                      </Button>
                    )}
                    {isAvailableLink(template.downloadUrl) && (
                      <Button asChild size="sm">
                        <a href={template.downloadUrl} download>
                          Download <Download className="ml-2 size-4" />
                        </a>
                      </Button>
                    )}
                    {!isAvailableLink(template.previewUrl) && !isAvailableLink(template.downloadUrl) && (
                      <p className="text-xs text-muted-foreground">Preview and download links coming soon.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
