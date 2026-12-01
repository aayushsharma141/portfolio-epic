import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

// Homepage sections for scroll navigation
const homeSections = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Work', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

// Page links for non-homepage navigation
const pageLinks = [
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Resume', path: '/resume' },
  { name: 'Experience Lab', path: '/experience-lab' },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const isHomepage = location.pathname === '/';

  // Keep scroll-reactive styles to a single threshold state instead of rerendering
  // the full navigation on every scroll frame.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Track active section on homepage
  useEffect(() => {
    if (!isHomepage) return;

    const observers: IntersectionObserver[] = [];

    homeSections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [isHomepage]);

  // Scroll to section handler
  const scrollToSection = useCallback((sectionId: string) => {
    if (mobileMenuOpen) {
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
    setMobileMenuOpen(false);
    if (!isHomepage) {
      navigate(`/#${sectionId}`);
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
    setMobileMenuOpen(false);
  }, [isHomepage, mobileMenuOpen, navigate, prefersReducedMotion]);

  const isTransparent = isHomepage && !isScrolled && !mobileMenuOpen;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-500',
        isTransparent
          ? 'bg-transparent'
          : 'border-b border-border/30'
      )}
      style={
        !isTransparent
          ? {
              backgroundColor: 'hsl(var(--background) / 0.88)',
              backdropFilter: 'blur(16px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
            }
          : undefined
      }
    >
      <div className="container-custom">
        <motion.div 
          className="flex items-center justify-between gap-4"
          animate={{ height: isScrolled ? 64 : 80 }}
          transition={{ duration: 0.3 }}
        >
          {/* Logo */}
          <Link to="/" className="relative z-10 flex-shrink-0">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className={cn(
                'text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 block',
                isTransparent ? 'text-white' : 'text-foreground'
              )}
            >
              {personalInfo.name.split(' ')[0]}
              <span className="gradient-text">.</span>
            </motion.span>
          </Link>

          {/* Capsule Navigation - Desktop */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center justify-center flex-1">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={cn(
                'relative flex items-center gap-1 px-2 py-1.5 rounded-full border transition-all duration-300',
                isTransparent
                  ? 'bg-white/10 border-white/20 backdrop-blur-xl'
                  : 'bg-card/70 border-border/50 backdrop-blur-xl shadow-lg shadow-black/5'
              )}
            >
              {/* Animated active pill indicator */}
              {isHomepage && homeSections.map((section) => (
                section.id === activeSection && (
                  <motion.div
                    key="active-pill"
                    layoutId="activeNavPill"
                    className="absolute inset-y-1.5 rounded-full"
                    style={{
                      background: isTransparent 
                        ? 'rgba(255, 255, 255, 0.15)' 
                        : 'linear-gradient(135deg, hsl(var(--brand-sky) / 0.2), hsl(var(--exp-purple-electric) / 0.15))',
                      boxShadow: isTransparent 
                        ? '0 0 10px rgba(255, 255, 255, 0.1)' 
                        : '0 0 15px hsl(var(--brand-sky) / 0.2)',
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )
              ))}

              {homeSections.map((section, index) => (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  aria-current={isHomepage && activeSection === section.id ? 'location' : undefined}
                  className={cn(
                    'relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                    isTransparent
                      ? activeSection === section.id
                        ? 'text-white font-semibold'
                        : 'text-white/70 hover:text-white'
                      : activeSection === section.id
                        ? 'text-foreground font-semibold'
                        : 'text-muted-foreground hover:text-foreground'
                  )}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {section.name}
                </motion.button>
              ))}

              {/* Separator */}
              <div className={cn(
                'w-px h-5 mx-1',
                isTransparent ? 'bg-white/20' : 'bg-border'
              )} />

              {/* Page links */}
              {pageLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                  className={cn(
                    'relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300',
                    isTransparent
                      ? location.pathname === link.path
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                      : location.pathname === link.path
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </motion.div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              ref={menuToggleRef}
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={cn(
                'size-10 relative',
                isTransparent && 'text-white hover:bg-white/10'
              )}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="size-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="size-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-navigation"
            className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <nav aria-label="Mobile navigation" className="container-custom py-4 flex flex-col gap-2">
              {/* Section links for homepage */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-2">
                  Sections
                </span>
                {homeSections.map((section, index) => (
                  <motion.button
                    key={section.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => scrollToSection(section.id)}
                    aria-current={isHomepage && activeSection === section.id ? 'location' : undefined}
                    className={cn(
                      'px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 text-left',
                      isHomepage && activeSection === section.id
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    )}
                  >
                    {section.name}
                  </motion.button>
                ))}
              </div>

              {/* Separator */}
              <div className="h-px bg-border my-2" />

              {/* Page links */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-2">
                  Pages
                </span>
                {pageLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: (homeSections.length + index) * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
                      }}
                      aria-current={location.pathname === link.path ? 'page' : undefined}
                      className={cn(
                        'px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 block',
                        location.pathname === link.path
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      )}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
