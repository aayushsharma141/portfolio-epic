import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export function ROICalculator() {
  const [adSpend, setAdSpend] = useState(50000);
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className="col-span-2 md:col-span-6 lg:col-span-6 row-span-1 lg:row-span-2
                 border border-[hsl(var(--exp-border))] bg-[hsl(var(--exp-surface))] p-4 md:p-6 lg:p-8"
    >
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h3 className="font-exp-serif text-lg md:text-xl lg:text-2xl font-light text-exp-text-primary">
          ROI <strong className="font-bold">Calculator</strong>
        </h3>
        <span className="font-exp-mono text-[8px] tracking-[0.15em] uppercase text-exp-accent border border-[hsl(var(--exp-accent)/0.3)] px-2 py-0.5">
          Live
        </span>
      </div>

      {/* Slider */}
      <div className="mb-6 md:mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="font-exp-mono text-[9px] tracking-[0.15em] uppercase text-exp-text-secondary">Monthly Ad Spend</span>
          <span className="font-exp-serif text-lg md:text-xl font-bold text-exp-accent">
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
          style={{
            background: 'hsl(var(--exp-dim))',
          }}
          aria-label="Monthly ad spend"
          aria-valuetext={formatCurrency(adSpend)}
          className="w-full h-[3px] rounded-full appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--exp-accent))] focus-visible:ring-offset-4
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
        />
        <style>{`
          input[type="range"]::-webkit-slider-thumb {
            background: hsl(var(--exp-accent));
            box-shadow: 0 0 8px hsl(var(--exp-accent));
          }
        `}</style>
        <div className="flex justify-between font-exp-mono text-[9px] text-exp-text-secondary mt-2">
          <span>₹10K</span>
          <span>₹5L</span>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <ResultCard label="Leads Generated" value={leads} />
        <ResultCard label="Projected Conversions" value={conversions} />
        <ResultCard label="Projected revenue" value={revenue} format="currency" />
        <ResultCard label="ROI estimate" value={roi} format="percent" highlight />
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-exp-text-secondary">
        Illustrative estimate based on ₹150 cost per lead, 15% lead-to-customer conversion, and ₹1.68L customer lifetime value. Actual results vary; this is not a guarantee.
      </p>
    </div>
  );
}

function ResultCard({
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
  const animatedValue = useRef(value);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    if (prefersReducedMotion) {
      animatedValue.current = value;
      return;
    }
    if (animatedValue.current === value) return;

    const obj = { val: animatedValue.current };
    const tween = gsap.to(obj, {
      val: value,
      duration: 0.6,
      ease: 'power2.out',
      snap: { val: 1 },
      overwrite: 'auto',
      onUpdate: () => {
        animatedValue.current = obj.val;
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

    return () => {
      tween.kill();
    };
  }, [value, format, prefersReducedMotion]);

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
      className={`p-3 md:p-4 text-center border ${
        highlight
          ? 'border-[hsl(var(--exp-accent))]'
          : 'border-[hsl(var(--exp-border))]'
      }`}
      style={highlight ? { background: 'linear-gradient(135deg, hsl(var(--exp-purple-dark)), hsl(var(--exp-accent)))' } : { background: 'hsl(var(--exp-surface2))' }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <span className={`block font-exp-mono text-[9px] tracking-[0.15em] uppercase mb-1 ${
        highlight ? 'text-exp-gold' : 'text-exp-text-secondary'
      }`}>
        {label}
      </span>
      <span
        ref={numRef}
        className={`block font-exp-serif text-lg md:text-xl lg:text-2xl font-bold tabular-nums ${
          highlight ? 'text-white' : 'text-exp-accent'
        }`}
      >
        {displayValue()}
      </span>
    </motion.div>
  );
}
