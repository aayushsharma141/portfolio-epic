import { SEOHead } from '@/components/seo/SEOHead';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <SEOHead 
        title="Aayush Sharma | Office Executive & Web Developer"
        description="Office Executive & Admin | Operations Coordinator | Web Developer. Transforming businesses through efficient operations and modern web solutions."
      />
      
      <div className="min-h-screen">
        <section id="hero">
          <HeroSection />
        </section>
        <AboutSection />
        <ResumeSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </>
  );
}
