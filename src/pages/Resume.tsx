import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Download } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { ScrollRevealButton } from '@/components/ui/scroll-reveal-button';
import { workExperience, education, certifications, tools, personalInfo } from '@/data/portfolio';

export default function Resume() {
  return (
    <>
      <SEOHead title="Resume | Aayush Sharma" description="View Aayush Sharma's professional resume, work experience, education, and skills." />
      
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">My <span className="gradient-text">Resume</span></h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">{personalInfo.tagline}</p>
            <ScrollRevealButton 
              text="Download CV" 
              icon={<Download className="size-5 text-primary-foreground" />}
              href="#"
            />
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Work Experience */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10"><Briefcase className="size-6 text-primary" /></div>
                <h2 className="text-2xl font-semibold">Work Experience</h2>
              </div>
              {workExperience.map((job, i) => (
                <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-card p-6 rounded-xl border border-border">
                  <div className="flex flex-wrap justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <span className="text-sm text-primary">{job.startDate} - {job.endDate}</span>
                  </div>
                  <p className="text-muted-foreground mb-3">{job.company} • {job.location}</p>
                  <p className="text-sm mb-3">{job.description}</p>
                  <ul className="space-y-1">{job.achievements.map((a, idx) => <li key={idx} className="text-sm text-muted-foreground">• {a}</li>)}</ul>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Education */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10"><GraduationCap className="size-6 text-primary" /></div>
                  <h2 className="text-xl font-semibold">Education</h2>
                </div>
                <div className="space-y-4">
                  {education.map(edu => (
                    <div key={edu.id} className="bg-card p-4 rounded-xl border border-border">
                      <p className="text-sm text-primary mb-1">{edu.startYear} - {edu.endYear}</p>
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10"><Award className="size-6 text-primary" /></div>
                  <h2 className="text-xl font-semibold">Certifications</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {certifications.map(cert => (
                    <span key={cert.id} className="px-3 py-2 bg-secondary rounded-lg text-sm">{cert.name}</span>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Tools</h2>
                <div className="flex flex-wrap gap-2">
                  {tools.map(t => <span key={t.name} className="px-3 py-1.5 bg-muted rounded text-sm">{t.name}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
