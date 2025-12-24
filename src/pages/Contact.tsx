import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Linkedin, Github, Twitter, Send, Clock } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { ContactForm } from '@/components/forms/ContactForm';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';

/**
 * Contact page with form and contact information
 * Features validated contact form and availability status
 */
export default function Contact() {
  return (
    <>
      <SEOHead
        title="Contact"
        description={`Get in touch with ${personalInfo.name} for collaborations, projects, and growth partnerships. ${personalInfo.availability}`}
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
                Get in Touch
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
                Let's discuss your next project or collaboration
              </p>
            </motion.div>
          </div>
        </section>

        {/* Availability Banner */}
        <section className="py-6 px-6 lg:px-8 bg-primary/5 border-b border-primary/20">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center gap-3 text-center"
            >
              <div className="relative">
                <Clock className="size-5 text-primary" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </div>
              <span className="text-primary font-medium">{personalInfo.availability}</span>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    Send a Message
                  </h2>
                  <p className="text-muted-foreground font-light">
                    Fill out the form below and I'll get back to you within 24-48 hours.
                  </p>
                </div>

                <ContactForm />
              </motion.div>

              {/* Contact Information */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    Contact Information
                  </h2>
                  <p className="text-muted-foreground font-light">
                    Prefer to reach out directly? Here's how you can contact me.
                  </p>
                </div>

                <Separator />

                {/* Contact Details */}
                <div className="space-y-6">
                  {/* Email */}
                  <motion.div 
                    className="flex items-start gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Mail className="size-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">
                        Email
                      </p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-base md:text-lg font-light hover:text-primary transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </motion.div>

                  {/* Phone */}
                  <motion.div 
                    className="flex items-start gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Phone className="size-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">
                        Phone
                      </p>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="text-base md:text-lg font-light hover:text-primary transition-colors"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </motion.div>

                  {/* Location */}
                  <motion.div 
                    className="flex items-start gap-4 group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <MapPin className="size-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">
                        Location
                      </p>
                      <p className="text-base md:text-lg font-light">
                        {personalInfo.location}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <Separator />

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className="text-lg font-light tracking-wide text-muted-foreground">
                    Connect on Social
                  </h3>
                  <div className="flex items-center gap-3">
                    {personalInfo.socialLinks.instagram && (
                      <a
                        href={personalInfo.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 hover:scale-110 transition-all duration-300"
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
                        className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 hover:scale-110 transition-all duration-300"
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
                        className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 hover:scale-110 transition-all duration-300"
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
                        className="p-3 border border-border rounded-xl hover:bg-primary/10 hover:border-primary/30 hover:scale-110 transition-all duration-300"
                        aria-label="Twitter"
                      >
                        <Twitter className="size-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Quick CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <Send className="size-5 text-primary" />
                      <h3 className="text-lg font-medium">Quick Response</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      I typically respond to messages within 24-48 hours. For urgent matters, feel free to call directly.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-16" />
      </div>
    </>
  );
}
