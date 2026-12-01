import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

// Define homepage sections in order for keyboard navigation
const SECTIONS = ['home', 'about', 'projects', 'skills', 'testimonials', 'contact'] as const;
type SectionId = typeof SECTIONS[number];

interface UseKeyboardNavigationOptions {
  enabled?: boolean;
}

/**
 * Hook for keyboard-based section navigation on the homepage
 * Supports ArrowUp/Down, Home/End keys for accessibility
 */
export function useKeyboardNavigation(options: UseKeyboardNavigationOptions = {}) {
  const { enabled = true } = options;
  const location = useLocation();
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState<SectionId>('home');
  const [showHint, setShowHint] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const isHomepage = location.pathname === '/';

  // Scroll to a specific section
  const scrollToSection = useCallback((sectionId: SectionId) => {
    if (!isHomepage) {
      navigate(`/#${sectionId}`);
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      setCurrentSection(sectionId);
    }
  }, [isHomepage, navigate, prefersReducedMotion]);

  // Navigate to previous section
  const navigatePrev = useCallback(() => {
    const currentIndex = SECTIONS.indexOf(currentSection);
    if (currentIndex > 0) {
      scrollToSection(SECTIONS[currentIndex - 1]);
    }
  }, [currentSection, scrollToSection]);

  // Navigate to next section
  const navigateNext = useCallback(() => {
    const currentIndex = SECTIONS.indexOf(currentSection);
    if (currentIndex < SECTIONS.length - 1) {
      scrollToSection(SECTIONS[currentIndex + 1]);
    }
  }, [currentSection, scrollToSection]);

  // Navigate to first section
  const navigateFirst = useCallback(() => {
    scrollToSection('home');
  }, [scrollToSection]);

  // Navigate to last section
  const navigateLast = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  // Handle keyboard events
  useEffect(() => {
    if (!enabled || !isHomepage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't interfere with input elements or modals
      const target = event.target as HTMLElement;
      if (
        target.isContentEditable ||
        target.closest('input, textarea, select, button, a, [role="button"], [role="slider"], [role="dialog"], [role="listbox"], [role="menu"]')
      ) {
        return;
      }

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault();
          navigateNext();
          setShowHint(false);
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault();
          navigatePrev();
          setShowHint(false);
          break;
        case 'Home':
          event.preventDefault();
          navigateFirst();
          setShowHint(false);
          break;
        case 'End':
          event.preventDefault();
          navigateLast();
          setShowHint(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, isHomepage, navigateNext, navigatePrev, navigateFirst, navigateLast]);

  // Track current section based on scroll position
  useEffect(() => {
    if (!isHomepage) return;

    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
              setCurrentSection(sectionId);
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

  // Hide hint after first navigation or after 10 seconds
  useEffect(() => {
    if (!showHint) return;
    
    const timer = setTimeout(() => {
      setShowHint(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, [showHint]);

  return {
    currentSection,
    sections: SECTIONS,
    scrollToSection,
    navigatePrev,
    navigateNext,
    navigateFirst,
    navigateLast,
    showHint,
    dismissHint: () => setShowHint(false),
    isHomepage,
  };
}
