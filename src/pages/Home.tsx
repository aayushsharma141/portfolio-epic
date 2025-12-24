import { SEOHead } from '@/components/seo/SEOHead';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { SocialMediaSection } from '@/components/sections/SocialMediaSection';
import { WebsitesSection } from '@/components/sections/WebsitesSection';
import { TemplatesSection } from '@/components/sections/TemplatesSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <SEOHead 
        title="Aayush Sharma | Office Executive • Digital Strategist • Web Creator"
        description="Exploring every path, building something new. I evolve through what I build — from operations to digital creation, every project is a chapter in my journey of growth."
      />
      
      <div className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <ResumeSection />
        <SocialMediaSection />
        <WebsitesSection />
        <TemplatesSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </div>
    </>
  );
}
