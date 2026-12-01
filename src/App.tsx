import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ReducedMotionProvider } from "@/components/providers/ReducedMotionProvider";
import { Layout } from "@/components/layout/Layout";
import { SkipToContent } from "@/components/ui/SkipToContent";
import { LoadingFallback } from "@/components/ui/LoadingFallback";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { MotionConfig } from "framer-motion";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import { lazy, Suspense, useEffect } from "react";

const Index = lazy(() => import("./pages/Index"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Resume = lazy(() => import("./pages/Resume"));
const ExperienceLab = lazy(() => import("./pages/ExperienceLab"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTopOnNavigation() {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    // Client-side route changes can resolve a lazy page after the URL hash is set.
    // Observe DOM changes so section links still work when the destination was unloaded.
    let scrollFrame = 0;
    const targetId = decodeURIComponent(hash.slice(1));
    const findTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return false;
      observer.disconnect();
      window.clearTimeout(timeout);
      scrollFrame = window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
      return true;
    };
    const observer = new MutationObserver(findTarget);
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 5000);
    findTarget();
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(scrollFrame);
    };
  }, [pathname, hash, prefersReducedMotion]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Routes location={location}>
      <Route path="/" element={<Index />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/experience-lab" element={<ExperienceLab />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function AppContent() {
  return (
    <BrowserRouter>
      <ScrollToTopOnNavigation />
      <SkipToContent />
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <AnimatedRoutes />
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <ReducedMotionProvider>
        <MotionConfig reducedMotion="user">
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppContent />
          </TooltipProvider>
        </MotionConfig>
      </ReducedMotionProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
