import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { SEOHead } from '@/components/seo/SEOHead';
import { GradientMeshBackground } from '@/components/experience-lab/GradientMeshBackground';
import { FluidCursor } from '@/components/experience-lab/FluidCursor';
import { ExperienceLabIntro } from '@/components/experience-lab/ExperienceLabIntro';
import { BentoGrid, BentoSection } from '@/components/experience-lab/BentoGrid';
import { ManifestoTile } from '@/components/experience-lab/ManifestoTile';
import { FlipCard } from '@/components/experience-lab/FlipCard';
import { BusinessModelSlider } from '@/components/experience-lab/BusinessModelSlider';
import { StrategyTicker } from '@/components/experience-lab/StrategyTicker';
import { AIToolsGrid } from '@/components/experience-lab/AIToolsGrid';
import { VocabularyTerminal } from '@/components/experience-lab/VocabularyTerminal';
import { ROICalculator } from '@/components/experience-lab/ROICalculator';
import { PremiumCTA } from '@/components/experience-lab/PremiumCTA';
import { EcosystemGraph } from '@/components/experience-lab/EcosystemGraph';
import { ClientProfiles } from '@/components/experience-lab/ClientProfiles';
import { SectionDots } from '@/components/experience-lab/SectionDots';
import { ExpandableCard, ManifestoExpandedContent, ROIExpandedContent } from '@/components/experience-lab/ExpandableCard';
import { ParticleDust } from '@/components/experience-lab/ParticleDust';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';
import { useGPUTier } from '@/hooks/useGPUTier';

// Lazy-load R3F glass orbs (heavy)
const GlassOrbs3D = lazy(() =>
  import('@/components/experience-lab/GlassOrbs3D').then(m => ({ default: m.GlassOrbs3D }))
);

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

const flipCardData: { term: string; definition: string; maturity: MaturityStage }[] = [
  { term: 'Hyperlocal Focus', definition: 'Targeting a 2-5km radius to ensure high-intent lead flow in Tier-3 markets', maturity: 'evergreen' },
  { term: 'Multi-Touch Attribution', definition: 'Building trust through synchronized touchpoints across Google, Instagram, and WhatsApp', maturity: 'evergreen' },
  { term: 'LTV', definition: 'The cumulative revenue of a member justified against acquisition costs', maturity: 'evergreen' },
  { term: 'Dark Social', definition: 'Elite, invisible networking within private enclaves vs. public advertising', maturity: 'budding' },
  { term: 'Economics of Exclusion', definition: 'The strategic principle that refusing low-value work signals quality and increases brand equity', maturity: 'budding' },
  { term: 'Blue Ocean', definition: 'A market space of high complexity and reward where competition is irrelevant through value innovation', maturity: 'evergreen' },
  { term: 'Concierge Protocol', definition: 'Service layer removing friction and managing client anxiety, transforming delivery into experience', maturity: 'seedling' },
  { term: 'Strategic Moat', definition: 'Sustainable competitive advantage preventing market entry and ensuring long-term positioning', maturity: 'budding' },
];

function CinematicCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, hsl(262 83% 58% / 0.6), hsl(189 94% 43% / 0.2), transparent)' }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-exp-text-primary leading-tight"
        >
          Ready to Architect Your Digital Empire?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-6 text-lg text-exp-text-secondary"
        >
          From strategy to execution — let's build something extraordinary.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <PremiumCTA href="/resume" variant="primary">Download CV</PremiumCTA>
          <PremiumCTA href="/contact" variant="secondary">Work With Me</PremiumCTA>
        </motion.div>
      </div>
    </section>
  );
}

export default function ExperienceLab() {
  const [showContent, setShowContent] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const gpuTier = useGPUTier();

  // Determine what heavy effects to enable based on GPU tier + reduced motion
  const enableR3F = isDesktop && gpuTier !== 'low' && !prefersReducedMotion;
  const enableParticles = gpuTier !== 'low' && !prefersReducedMotion;

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 1024);

    // Skip intro animations if reduced motion preferred
    if (prefersReducedMotion) {
      setIntroComplete(true);
      setShowContent(true);
      return;
    }

    const introTimer = setTimeout(() => setIntroComplete(true), 5000);
    const contentTimer = setTimeout(() => setShowContent(true), 6000);
    return () => {
      clearTimeout(introTimer);
      clearTimeout(contentTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <SEOHead
        title="Experience Lab"
        description="Visualizing the architecture of digital empires through strategic restructuring, hyper-local ecosystems, and AI-native execution."
      />

      <GradientMeshBackground />
      {enableParticles && <ParticleDust />}
      {!prefersReducedMotion && <FluidCursor />}

      <main id="main-content" className="relative min-h-screen">
        {/* Intro overlay — fixed positioning, no layout impact */}
        <AnimatePresence>
          {!introComplete && (
            <div className="relative" style={{ position: 'contents' as any }}>
              {enableR3F && (
                <Suspense fallback={null}>
                  <GlassOrbs3D />
                </Suspense>
              )}
              <ExperienceLabIntro />
            </div>
          )}
        </AnimatePresence>

        {/* Reserve viewport height so main never collapses during intro→content transition */}
        <div className={showContent ? undefined : 'min-h-screen'}>
          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
              <SectionDots />

              <BentoGrid>
                {/* Section 1: Strategic Framework */}
                <BentoSection label="STRATEGIC FRAMEWORK" index={0} id="section-framework">
                  <ExpandableCard title="Strategic Manifesto" expandedContent={<ManifestoExpandedContent />}>
                    <ManifestoTile />
                  </ExpandableCard>
                  <VocabularyTerminal />
                </BentoSection>

                {/* Section 2: Vocabulary */}
                <BentoSection label="VOCABULARY" index={1} id="section-vocabulary">
                  {flipCardData.map((card, index) => (
                    <FlipCard
                      key={card.term}
                      term={card.term}
                      definition={card.definition}
                      index={index}
                      maturity={card.maturity}
                    />
                  ))}
                </BentoSection>

                {/* Section 3: Execution Model */}
                <BentoSection label="EXECUTION MODEL" index={2} id="section-execution">
                  <BusinessModelSlider />
                  <AIToolsGrid />
                </BentoSection>

                {/* Section 4: Ecosystem */}
                <BentoSection label="ECOSYSTEM" index={3} id="section-ecosystem">
                  <EcosystemGraph />
                  <ClientProfiles />
                </BentoSection>

                {/* Section 5: Performance */}
                <BentoSection label="PERFORMANCE" index={4} id="section-performance">
                  <StrategyTicker />
                  <ExpandableCard title="ROI Methodology" expandedContent={<ROIExpandedContent />}>
                    <ROICalculator />
                  </ExpandableCard>
                </BentoSection>
              </BentoGrid>

              <CinematicCTA />
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </main>
    </>
  );
}
