import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEOHead } from '@/components/seo/SEOHead';
import { GradientMeshBackground } from '@/components/experience-lab/GradientMeshBackground';
import { FluidCursor } from '@/components/experience-lab/FluidCursor';
import { ExperienceLabIntro } from '@/components/experience-lab/ExperienceLabIntro';
import { CoverHero } from '@/components/experience-lab/CoverHero';
import { ScrollProgress } from '@/components/experience-lab/ScrollProgress';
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
import { PerformanceMeters } from '@/components/experience-lab/PerformanceMeters';
import { ExpandableCard, ManifestoExpandedContent, ROIExpandedContent } from '@/components/experience-lab/ExpandableCard';
import { ParticleDust } from '@/components/experience-lab/ParticleDust';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';
import { useGPUTier } from '@/hooks/useGPUTier';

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

  return (
    <section ref={ref} className="relative py-20 md:py-32 px-6 md:px-16 lg:px-20 border-t border-[hsl(var(--exp-border))]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-end">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-exp-serif text-[clamp(36px,4vw,60px)] font-light leading-[1.1] text-exp-text-primary mb-8"
          >
            Ready to Build<br />
            <em className="text-exp-accent italic">Something Remarkable?</em>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <PremiumCTA href="/resume" variant="primary">Download CV</PremiumCTA>
            <PremiumCTA href="/contact" variant="secondary">Work With Me</PremiumCTA>
          </motion.div>

          {/* Tech footer */}
          <div className="mt-10 pt-8 border-t border-[hsl(var(--exp-border))]">
            <p className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-[hsl(var(--exp-dim))] leading-relaxed">
              This lab covers: Strategic Restructuring · Hyperlocal Ecosystems · AI-Native Execution · 
              Multi-Touch Attribution · Economics of Exclusion · Concierge Protocols · 
              Blue Ocean Strategy · Dark Social · LTV Optimization · Community Flywheels
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-right"
        >
          <div className="font-exp-serif text-2xl font-light text-exp-text-primary mb-2">
            Experience <span className="text-exp-accent">Lab</span>
          </div>
          <div className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary">
            Strategic Intelligence Platform
          </div>
          <div className="font-exp-serif text-sm text-[hsl(var(--exp-dim))] mt-2">
            Prepared March 2026
          </div>
          <div className="w-48 h-px ml-auto mt-6"
            style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--exp-accent)))' }}
          />
          <div className="font-exp-serif text-sm text-[hsl(var(--exp-dim))] italic mt-4">
            "Every business tells a story.<br />We write it with strategy."
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ExperienceLab() {
  const [showContent, setShowContent] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const gpuTier = useGPUTier();

  const enableParticles = gpuTier !== 'low' && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroComplete(true);
      setShowContent(true);
      return;
    }

    const introTimer = setTimeout(() => {
      setIntroComplete(true);
      setShowContent(true);
    }, 4500);
    return () => clearTimeout(introTimer);
  }, [prefersReducedMotion]);

  return (
    <>
      <SEOHead
        title="Experience Lab"
        description="Visualizing the architecture of digital empires through strategic restructuring, hyper-local ecosystems, and AI-native execution."
      />

      <GradientMeshBackground />
      {enableParticles && <ParticleDust />}
      

      <main id="main-content" className="relative min-h-screen">
        {/* Experience Lab keeps its own page-specific progress indicator. */}
        <ScrollProgress />
        {gpuTier !== 'low' && !prefersReducedMotion && <FluidCursor />}


        {/* Intro overlay */}
        <AnimatePresence>
          {!introComplete && (
            <ExperienceLabIntro onSkip={() => {
              setIntroComplete(true);
              setShowContent(true);
            }} />
          )}
        </AnimatePresence>

        {/* Reserve viewport height during intro */}
        <div className={showContent ? undefined : 'min-h-screen'}>
          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <SectionDots />

                {/* Cover Hero - Split layout like the HTML */}
                <div id="section-cover">
                  <CoverHero />
                </div>

                <BentoGrid>
                  {/* Section 1: Strategic Framework */}
                  <BentoSection label="Strategic Framework" index={0} id="section-framework">
                    <ExpandableCard title="Strategic Manifesto" expandedContent={<ManifestoExpandedContent />} className="col-span-2 md:col-span-6 lg:col-span-8">
                      <ManifestoTile />
                    </ExpandableCard>
                    <VocabularyTerminal />
                  </BentoSection>

                  {/* Section 2: Vocabulary */}
                  <BentoSection label="Vocabulary" index={1} id="section-vocabulary">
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
                  <BentoSection label="Execution Model" index={2} id="section-execution">
                    <BusinessModelSlider />
                    <AIToolsGrid />
                  </BentoSection>

                  {/* Section 4: Ecosystem */}
                  <BentoSection label="Ecosystem" index={3} id="section-ecosystem">
                    <EcosystemGraph />
                    <ClientProfiles />
                  </BentoSection>

                  {/* Section 5: Performance */}
                  <BentoSection label="Performance" index={4} id="section-performance">
                    <StrategyTicker />
                    <ExpandableCard title="ROI Methodology" expandedContent={<ROIExpandedContent />} className="col-span-2 md:col-span-6 lg:col-span-12">
                      <ROICalculator />
                    </ExpandableCard>
                    <PerformanceMeters />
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
