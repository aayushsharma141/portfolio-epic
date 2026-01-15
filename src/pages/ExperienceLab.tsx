import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEOHead } from '@/components/seo/SEOHead';
import { GradientMeshBackground } from '@/components/experience-lab/GradientMeshBackground';
import { FluidCursor } from '@/components/experience-lab/FluidCursor';
import { ExperienceLabIntro } from '@/components/experience-lab/ExperienceLabIntro';
import { BentoGrid } from '@/components/experience-lab/BentoGrid';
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
import { ExpandableCard, ManifestoExpandedContent, ROIExpandedContent } from '@/components/experience-lab/ExpandableCard';

type MaturityStage = 'seedling' | 'budding' | 'evergreen';

const flipCardData: { term: string; definition: string; maturity: MaturityStage }[] = [
  {
    term: 'Hyperlocal Focus',
    definition: 'Targeting a 2-5km radius to ensure high-intent lead flow in Tier-3 markets',
    maturity: 'evergreen',
  },
  {
    term: 'Multi-Touch Attribution',
    definition: 'Building trust through synchronized touchpoints across Google, Instagram, and WhatsApp',
    maturity: 'evergreen',
  },
  {
    term: 'LTV',
    definition: 'The cumulative revenue of a member justified against acquisition costs',
    maturity: 'evergreen',
  },
  {
    term: 'Dark Social',
    definition: 'Elite, invisible networking within private enclaves vs. public advertising',
    maturity: 'budding',
  },
  {
    term: 'Economics of Exclusion',
    definition: 'The strategic principle that refusing low-value work signals quality and increases brand equity',
    maturity: 'budding',
  },
  {
    term: 'Blue Ocean',
    definition: 'A market space of high complexity and reward where competition is irrelevant through value innovation',
    maturity: 'evergreen',
  },
  {
    term: 'Concierge Protocol',
    definition: 'Service layer removing friction and managing client anxiety, transforming delivery into experience',
    maturity: 'seedling',
  },
  {
    term: 'Strategic Moat',
    definition: 'Sustainable competitive advantage preventing market entry and ensuring long-term positioning',
    maturity: 'budding',
  },
];

export default function ExperienceLab() {
  const [showContent, setShowContent] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    // Show intro, then content after intro animation
    const introTimer = setTimeout(() => {
      setIntroComplete(true);
    }, 5000);

    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 6000);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  return (
    <>
      <SEOHead
        title="Experience Lab"
        description="Visualizing the architecture of digital empires through strategic restructuring, hyper-local ecosystems, and AI-native execution."
      />

      {/* Fixed Background */}
      <GradientMeshBackground />
      
      {/* Fluid Cursor - Desktop Only */}
      <FluidCursor />

      <main id="main-content" className="relative min-h-screen">
        {/* Entry Sequence */}
        <AnimatePresence>
          {!introComplete && <ExperienceLabIntro />}
        </AnimatePresence>

        {/* Main Content */}
        <AnimatePresence>
          {showContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <BentoGrid>
                {/* Row 1: Manifesto + Terminal */}
                <ExpandableCard
                  title="Strategic Manifesto"
                  expandedContent={<ManifestoExpandedContent />}
                >
                  <ManifestoTile />
                </ExpandableCard>
                <VocabularyTerminal />

                {/* Row 2: Flip Cards (8 cards) */}
                {flipCardData.map((card, index) => (
                  <FlipCard
                    key={card.term}
                    term={card.term}
                    definition={card.definition}
                    index={index}
                    maturity={card.maturity}
                  />
                ))}

                {/* Row 3: Business Model + AI Tools */}
                <BusinessModelSlider />
                <AIToolsGrid />

                {/* Row 4: Ecosystem Graph + Client Profiles */}
                <EcosystemGraph />
                <ClientProfiles />

                {/* Row 5: Ticker + ROI Calculator */}
                <StrategyTicker />
                <ExpandableCard
                  title="ROI Methodology"
                  expandedContent={<ROIExpandedContent />}
                >
                  <ROICalculator />
                </ExpandableCard>
              </BentoGrid>

              {/* CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 py-20 px-4"
              >
                <PremiumCTA href="/resume" variant="primary">
                  Download CV
                </PremiumCTA>
                <PremiumCTA href="/contact" variant="secondary">
                  Work With Me
                </PremiumCTA>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
