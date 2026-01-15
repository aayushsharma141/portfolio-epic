import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExpandableCardProps {
  children: ReactNode;
  expandedContent: ReactNode;
  title: string;
  className?: string;
}

export function ExpandableCard({ children, expandedContent, title, className }: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* Normal card with expand trigger */}
      <div className={cn('relative group', className)}>
        {children}
        
        {/* Expand button */}
        <motion.button
          className={cn(
            'absolute top-3 right-3 p-2 rounded-lg',
            'bg-white/10 border border-white/20 backdrop-blur-sm',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-300',
            'hover:bg-white/20 hover:scale-110',
            'text-exp-text-secondary hover:text-exp-cyan',
            'z-20'
          )}
          onClick={() => setIsExpanded(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Expand ${title}`}
        >
          <Maximize2 className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Fullscreen overlay */}
      <AnimatePresence>
        {isExpanded && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
              onClick={() => setIsExpanded(false)}
            />

            {/* Expanded content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'fixed inset-4 md:inset-8 lg:inset-16 z-50',
                'exp-glass-card overflow-hidden flex flex-col',
                'border border-exp-cyan/30'
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10">
                <h2 className="font-serif text-xl md:text-2xl text-exp-text-primary">
                  {title}
                </h2>
                <motion.button
                  className={cn(
                    'p-2 rounded-lg',
                    'bg-white/10 border border-white/20',
                    'hover:bg-red-500/20 hover:border-red-500/50',
                    'text-exp-text-secondary hover:text-red-400',
                    'transition-colors duration-300'
                  )}
                  onClick={() => setIsExpanded(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                {expandedContent}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Pre-built expanded content components
export function ManifestoExpandedContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h3 className="text-exp-cyan font-semibold text-lg mb-4">The Philosophy</h3>
        <p className="text-exp-text-secondary leading-relaxed">
          In a world saturated with noise, the most powerful move is deliberate constraint. 
          We don't chase every opportunity—we architect ecosystems that compound value over time.
          This isn't about doing more; it's about doing what matters with surgical precision.
        </p>
      </section>

      <section>
        <h3 className="text-exp-purple-lavender font-semibold text-lg mb-4">Strategic Restructuring</h3>
        <p className="text-exp-text-secondary leading-relaxed mb-4">
          Before building, we deconstruct. Every business model contains hidden inefficiencies,
          legacy assumptions, and untapped leverage points. We identify these through:
        </p>
        <ul className="space-y-2 text-exp-text-secondary">
          <li className="flex items-start gap-3">
            <span className="text-exp-cyan">→</span>
            <span>Value chain analysis to find margin concentration points</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-exp-cyan">→</span>
            <span>Competitive positioning audits for blue ocean opportunities</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-exp-cyan">→</span>
            <span>Resource allocation optimization for maximum ROI</span>
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-exp-lime font-semibold text-lg mb-4">Hyper-Local Ecosystems</h3>
        <p className="text-exp-text-secondary leading-relaxed">
          Global scale is overrated. The real opportunity lies in dominating micro-markets with
          such intensity that competition becomes irrelevant. A 2-5km radius of absolute market
          leadership beats scattered national presence every time.
        </p>
      </section>

      <section>
        <h3 className="text-exp-purple-electric font-semibold text-lg mb-4">AI-Native Execution</h3>
        <p className="text-exp-text-secondary leading-relaxed">
          We don't use AI as a tool—we build AI into the operational DNA. From automated
          lead qualification to predictive inventory management, every workflow is designed
          with intelligence at its core, not bolted on as an afterthought.
        </p>
      </section>
    </div>
  );
}

export function ROIExpandedContent() {
  const methodology = [
    { step: '01', title: 'Lead Cost Analysis', desc: 'Calculate true cost-per-lead including hidden overhead' },
    { step: '02', title: 'Conversion Modeling', desc: 'Map the full funnel with stage-by-stage conversion rates' },
    { step: '03', title: 'LTV Projection', desc: 'Factor in retention, upsells, and referral value' },
    { step: '04', title: 'Payback Period', desc: 'Determine time to recoup customer acquisition costs' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h3 className="text-exp-cyan font-semibold text-lg mb-4">Calculation Methodology</h3>
        <p className="text-exp-text-secondary leading-relaxed mb-6">
          Our ROI projections are based on real performance data from hyperlocal fitness campaigns,
          not theoretical benchmarks. Here's how we arrive at the numbers:
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {methodology.map((item) => (
            <div
              key={item.step}
              className="p-4 rounded-lg bg-white/5 border border-white/10"
            >
              <span className="text-exp-purple-electric font-mono text-2xl">{item.step}</span>
              <h4 className="text-exp-text-primary font-semibold mt-2">{item.title}</h4>
              <p className="text-exp-text-secondary text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-exp-lime font-semibold text-lg mb-4">Key Assumptions</h3>
        <div className="space-y-3 text-exp-text-secondary">
          <div className="flex justify-between items-center py-2 border-b border-white/10">
            <span>Average Cost Per Lead</span>
            <span className="text-exp-cyan font-mono">₹150</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/10">
            <span>Lead-to-Member Conversion</span>
            <span className="text-exp-cyan font-mono">8%</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/10">
            <span>Average Member LTV (3 years)</span>
            <span className="text-exp-cyan font-mono">₹45,000</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/10">
            <span>Referral Rate</span>
            <span className="text-exp-cyan font-mono">15%</span>
          </div>
        </div>
      </section>
    </div>
  );
}
