import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BackToTop } from '@/components/ui/BackToTop';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { GlobalBackground } from '@/components/ui/GlobalBackground';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Main layout wrapper component
 * Provides consistent header and footer across all pages
 * Homepage removes top padding to allow header overlay on hero
 * Experience Lab has its own background system
 */
export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHomepage = location.pathname === '/';
  const isExperienceLab = location.pathname === '/experience-lab';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />
      
      {/* Global Background - Skip for Experience Lab which has its own */}
      {!isExperienceLab && <GlobalBackground />}
      
      <Header />
      <main 
        id="main-content" 
        className={`flex-1 ${isHomepage ? '' : 'pt-16'}`}
        tabIndex={-1}
      >
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
