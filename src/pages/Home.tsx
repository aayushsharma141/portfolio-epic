import { SEOHead } from '@/components/seo/SEOHead';
import { HeroSection } from '@/components/sections/HeroSection';
import { ScrollMarquee } from '@/components/sections/ScrollMarquee';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ClientMarquee } from '@/components/sections/ClientMarquee';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { KeyboardHint } from '@/components/ui/KeyboardHint';

export default function Home() {
  const { showHint, dismissHint, isHomepage } = useKeyboardNavigation();

  return (
    <>
      <SEOHead 
        title="Aayush Sharma | Office Executive • Digital Strategist • Web Creator"
        description="I evolve through what I build. From operations to digital creation, every project is a chapter in my journey of learning, resilience, and purposeful growth."
      />
      
      <div className="min-h-screen bg-brand-dark">
        <HeroSection />
        <ScrollMarquee />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ClientMarquee />
        <TestimonialsSection />
        <ContactSection />
      </div>

      {/* Keyboard navigation hint */}
      {isHomepage && <KeyboardHint show={showHint} onDismiss={dismissHint} />}
    </>
  );
}
