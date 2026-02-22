import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaturityLabel } from './MaturityLabel';

gsap.registerPlugin(ScrollTrigger);

export function ROICalculator() {
  const [adSpend, setAdSpend] = useState(50000);
  const ref = useRef<HTMLDivElement>(null);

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

  // GSAP entrance
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 exp-glass-card p-4 md:p-6 lg:p-8"
      style={{ opacity: 0 }}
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

      {/* Results Grid with number morphing */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <MorphingResultCard label="Leads Generated" value={leads} />
        <MorphingResultCard label="Projected Conversions" value={conversions} />
        <MorphingResultCard label="Total Revenue" value={revenue} format="currency" />
        <MorphingResultCard label="ROI" value={roi} format="percent" highlight />
      </div>
    </div>
  );
}

function MorphingResultCard({
  label,
  value,
  highlight = false,
  format,
}: {
  label: string;
  value: number;
  highlight?: boolean;
  format?: 'currency' | 'percent';
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const prevValue = useRef(value);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    const obj = { val: prevValue.current };
    gsap.to(obj, {
      val: value,
      duration: 0.6,
      ease: 'power2.out',
      snap: { val: 1 },
      onUpdate: () => {
        if (!el) return;
        if (format === 'currency') {
          const v = obj.val;
          if (v >= 10000000) el.textContent = `₹${(v / 10000000).toFixed(1)}Cr`;
          else if (v >= 100000) el.textContent = `₹${(v / 100000).toFixed(1)}L`;
          else el.textContent = `₹${Math.round(v).toLocaleString('en-IN')}`;
        } else if (format === 'percent') {
          el.textContent = `${Math.round(obj.val)}%`;
        } else {
          el.textContent = String(Math.round(obj.val));
        }
      },
    });
    prevValue.current = value;
  }, [value, format]);

  const displayValue = () => {
    if (format === 'currency') {
      if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
      if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
      return `₹${value.toLocaleString('en-IN')}`;
    }
    if (format === 'percent') return `${Math.round(value)}%`;
    return String(value);
  };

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
      <span
        className={`block text-[10px] md:text-xs uppercase tracking-wider mb-1 ${
          highlight ? 'text-exp-purple-lavender' : 'text-exp-text-secondary'
        }`}
      >
        {label}
      </span>
      <span
        ref={numRef}
        className={`block text-lg md:text-xl lg:text-2xl font-bold tabular-nums ${
          highlight ? 'text-white' : 'text-exp-cyan'
        }`}
      >
        {displayValue()}
      </span>
    </motion.div>
  );
}
