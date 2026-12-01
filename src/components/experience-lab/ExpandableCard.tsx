import { useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface ExpandableCardProps {
  children: ReactNode;
  expandedContent: ReactNode;
  title: string;
  className?: string;
}

export function ExpandableCard({ children, expandedContent, title, className }: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Dialog open={isExpanded} onOpenChange={setIsExpanded}>
      <div className={cn('relative group', className)}>
        {children}
        <DialogTrigger asChild>
          <motion.button
            type="button"
            className="absolute top-3 right-3 p-2 bg-[hsl(var(--exp-surface2))] border border-[hsl(var(--exp-border))] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 hover:bg-[hsl(var(--exp-accent)/0.1)] hover:border-[hsl(var(--exp-accent)/0.3)] text-exp-text-secondary hover:text-exp-accent z-20"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Expand ${title}`}
          >
            <Maximize2 className="w-4 h-4" />
          </motion.button>
        </DialogTrigger>
      </div>

      <DialogContent className="!fixed !inset-4 !z-[60] !w-auto !max-w-none !max-h-none !translate-x-0 !translate-y-0 !gap-0 !rounded-none !border-[hsl(var(--exp-accent)/0.3)] !bg-[hsl(var(--exp-surface))] !p-0 !shadow-2xl !flex !flex-col md:!inset-8 lg:!inset-16 [&>button]:hidden">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-[hsl(var(--exp-border))]">
          <DialogTitle className="font-exp-serif text-xl md:text-2xl text-exp-text-primary">
            {title}
          </DialogTitle>
          <DialogClose asChild>
            <motion.button
              type="button"
              className="p-2 bg-[hsl(var(--exp-surface2))] border border-[hsl(var(--exp-border))] hover:border-[hsl(var(--exp-accent))] text-exp-text-secondary hover:text-exp-accent transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </DialogClose>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 lg:p-8">
          {expandedContent}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ManifestoExpandedContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h3 className="text-exp-accent font-exp-sans font-semibold text-lg mb-4 tracking-[0.05em] uppercase">The Philosophy</h3>
        <p className="font-exp-serif text-exp-text-secondary leading-relaxed text-lg">
          In a world saturated with noise, the most powerful move is deliberate constraint. 
          We don't chase every opportunity—we architect ecosystems that compound value over time.
        </p>
      </section>

      <div className="exp-divider" style={{ margin: '32px 0' }} />

      <section>
        <h3 className="text-exp-gold font-exp-sans font-semibold text-lg mb-4 tracking-[0.05em] uppercase">Strategic Restructuring</h3>
        <p className="font-exp-serif text-exp-text-secondary leading-relaxed mb-4">
          Before building, we deconstruct. Every business model contains hidden inefficiencies,
          legacy assumptions, and untapped leverage points.
        </p>
        <ul className="space-y-2 font-exp-serif text-exp-text-secondary">
          <li className="flex items-start gap-3">
            <span className="text-exp-accent">→</span>
            <span>Value chain analysis to find margin concentration points</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-exp-accent">→</span>
            <span>Competitive positioning audits for blue ocean opportunities</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-exp-accent">→</span>
            <span>Resource allocation optimization for maximum ROI</span>
          </li>
        </ul>
      </section>

      <div className="exp-divider" style={{ margin: '32px 0' }} />

      <section>
        <h3 className="text-exp-accent2 font-exp-sans font-semibold text-lg mb-4 tracking-[0.05em] uppercase">Hyper-Local Ecosystems</h3>
        <p className="font-exp-serif text-exp-text-secondary leading-relaxed text-lg">
          Global scale is overrated. A 2-5km radius of absolute market
          leadership beats scattered national presence every time.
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
        <h3 className="text-exp-accent font-exp-sans font-semibold text-lg mb-4 tracking-[0.05em] uppercase">Calculation Methodology</h3>
        <p className="font-exp-serif text-exp-text-secondary leading-relaxed mb-6 text-lg">
          Our ROI projections are based on real performance data from hyperlocal fitness campaigns.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {methodology.map((item) => (
            <div
              key={item.step}
              className="p-4 border border-[hsl(var(--exp-border))] bg-[hsl(var(--exp-surface2))]"
            >
              <span className="font-exp-serif text-2xl text-exp-accent">{item.step}</span>
              <h4 className="font-exp-sans text-exp-text-primary font-semibold mt-2 text-sm tracking-[0.05em] uppercase">{item.title}</h4>
              <p className="font-exp-serif text-exp-text-secondary text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="exp-divider" style={{ margin: '32px 0' }} />

      <section>
        <h3 className="text-exp-gold font-exp-sans font-semibold text-lg mb-4 tracking-[0.05em] uppercase">Key Assumptions</h3>
        <div className="space-y-3 font-exp-serif text-exp-text-secondary">
          {[
            ['Average Cost Per Lead', '₹150'],
            ['Lead-to-Member Conversion', '8%'],
            ['Average Member LTV (3 years)', '₹45,000'],
            ['Referral Rate', '15%'],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-[hsl(var(--exp-border))]">
              <span>{label}</span>
              <span className="text-exp-accent font-exp-mono">{value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
