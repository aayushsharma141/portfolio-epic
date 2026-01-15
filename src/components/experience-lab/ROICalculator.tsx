import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MaturityLabel } from './MaturityLabel';

export function ROICalculator() {
  const [adSpend, setAdSpend] = useState(50000);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Calculation based on DJFC case study
  const costPerLead = 150;
  const conversionRate = 0.15;
  const avgMemberLTV = 168000;

  const leads = Math.round(adSpend / costPerLead);
  const conversions = Math.round(leads * conversionRate);
  const revenue = conversions * avgMemberLTV;
  const roi = ((revenue - adSpend) / adSpend) * 100;

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    return `₹${value.toLocaleString('en-IN')}`;
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 exp-glass-card p-4 md:p-6 lg:p-8"
    >
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-exp-text-primary">
          ROI Calculator
        </h3>
        <MaturityLabel stage="evergreen" />
      </div>

      {/* Slider */}
      <div className="mb-6 md:mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs md:text-sm text-exp-text-secondary">Monthly Ad Spend</span>
          <span className="text-lg md:text-xl font-bold text-exp-cyan">
            {formatCurrency(adSpend)}
          </span>
        </div>
        <input
          type="range"
          min={10000}
          max={500000}
          step={5000}
          value={adSpend}
          onChange={(e) => setAdSpend(Number(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                     [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-br 
                     [&::-webkit-slider-thumb]:from-exp-cyan [&::-webkit-slider-thumb]:to-exp-lime
                     [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg
                     [&::-webkit-slider-thumb]:shadow-exp-cyan/50"
          aria-label="Monthly ad spend slider"
        />
        <div className="flex justify-between text-[10px] md:text-xs text-exp-text-secondary mt-2">
          <span>₹10K</span>
          <span>₹5L</span>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <ResultCard label="Leads Generated" value={leads.toString()} />
        <ResultCard label="Projected Conversions" value={conversions.toString()} />
        <ResultCard label="Total Revenue" value={formatCurrency(revenue)} />
        <ResultCard label="ROI" value={`${roi.toFixed(0)}%`} highlight />
      </div>
    </motion.div>
  );
}

function ResultCard({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <motion.div
      className={`rounded-xl p-3 md:p-4 text-center ${
        highlight 
          ? 'bg-gradient-to-br from-exp-purple-dark to-exp-purple-electric' 
          : 'bg-white/5 border border-white/10'
      }`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <span className={`block text-[10px] md:text-xs uppercase tracking-wider mb-1 ${
        highlight ? 'text-exp-purple-lavender' : 'text-exp-text-secondary'
      }`}>
        {label}
      </span>
      <span className={`block text-lg md:text-xl lg:text-2xl font-bold ${
        highlight ? 'text-white' : 'text-exp-cyan'
      }`}>
        {value}
      </span>
    </motion.div>
  );
}
