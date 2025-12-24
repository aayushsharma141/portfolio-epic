import { motion } from 'framer-motion';
import { Instagram, Linkedin, Github, Mail, MapPin, Twitter } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { GrowthTimeline } from '@/components/ui/GrowthTimeline';

const philosophicalQuotes = [
  {
    quote: "Every skill mastered is a tool for service, every project completed is a lesson learned.",
    author: "Personal Philosophy"
  },
  {
    quote: "Growth happens at the intersection of discipline and creativity.",
    author: "Daily Reminder"
  },
  {
    quote: "I examine my own path — questioning, learning, growing with every challenge.",
    author: "Core Belief"
  }
];

const coreValues = [
  {
    title: "Continuous Learning",
    description: "Every day presents an opportunity to learn something new and expand my capabilities."
  },
  {
    title: "Attention to Detail",
    description: "Excellence lies in the details — whether in spreadsheets or website designs."
  },
  {
    title: "Growth Partnership",
    description: "I believe in building relationships that foster mutual growth and success."
  },
  {
    title: "Creative Problem-Solving",
    description: "Finding innovative solutions to complex challenges is what drives me forward."
  }
];

/**
 * About page with Aayush's biography and professional information
 * Features growth timeline, philosophical quotes, and core values
 */
export default function About() {
  return (
    <>
      <SEOHead
        title="About"
        description={`Learn about ${personalInfo.name}, ${personalInfo.tagline}. ${personalInfo.biography.split('\n\n')[0]}`}
        image={personalInfo.portraitImage}
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 border-b border-border">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4">
                About Me
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
                {personalInfo.tagline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Portrait and Biography - Split Layout */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Portrait Image */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-muted border border-border">
                  <img
                    src={personalInfo.portraitImage}
                    alt={personalInfo.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
                
                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {personalInfo.socialLinks.instagram && (
                    <a
                      href={personalInfo.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      aria-label="Instagram"
                    >
                      <Instagram className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.linkedin && (
                    <a
                      href={personalInfo.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.github && (
                    <a
                      href={personalInfo.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      aria-label="GitHub"
                    >
                      <Github className="size-5" />
                    </a>
                  )}
                  {personalInfo.socialLinks.twitter && (
                    <a
                      href={personalInfo.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      aria-label="Twitter"
                    >
                      <Twitter className="size-5" />
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Biography and Info */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {/* Name and Tagline */}
                <div className="space-y-3">
                  <h2 className="text-4xl md:text-5xl font-bold tracking-wide bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                    {personalInfo.name}
                  </h2>
                  <p className="text-xl text-muted-foreground font-light tracking-wide">
                    {personalInfo.roles.join(' • ')}
                  </p>
                </div>

                <Separator />

                {/* Biography */}
                <div className="space-y-4">
                  {personalInfo.biography.split('\n\n').map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="text-base md:text-lg font-light leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Contact Info */}
                <div className="pt-4 space-y-3 bg-card/50 rounded-xl p-4 border border-border/50">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="size-4 text-primary" />
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="size-4 text-primary" />
                    <span className="text-foreground">{personalInfo.location}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophical Quotes Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8 bg-card/30 border-y border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">
                Philosophy & Mindset
              </h2>
              <p className="text-muted-foreground font-light">
                Principles that guide my professional journey
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {philosophicalQuotes.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <p className="text-lg italic text-foreground mb-4 leading-relaxed">
                      "{item.quote}"
                    </p>
                    <p className="text-sm text-primary font-medium">— {item.author}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Growth Timeline Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">
                My Growth Journey
              </h2>
              <p className="text-muted-foreground font-light max-w-2xl mx-auto">
                From market research to web development — each chapter has shaped who I am today
              </p>
            </motion.div>

            <GrowthTimeline />
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8 bg-card/30 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">
                Core Values
              </h2>
              <p className="text-muted-foreground font-light">
                What I bring to every project and collaboration
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-card border border-border rounded-2xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-16" />
      </div>
    </>
  );
}
