import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ExternalLink, Download, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SEOHead } from '@/components/seo/SEOHead';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { SocialMediaSection } from '@/components/sections/SocialMediaSection';
import { WebsitesSection } from '@/components/sections/WebsitesSection';
import { TemplatesSection } from '@/components/sections/TemplatesSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <SEOHead 
        title="Aayush Sharma | Digital Marketing Expert & Web Developer"
        description="Transforming brands through strategic digital marketing and cutting-edge web solutions. Social Media Manager, Web Developer, and Brand Strategist."
      />
      
      <div className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <ResumeSection />
        <SocialMediaSection />
        <WebsitesSection />
        <TemplatesSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </>
  );
}
