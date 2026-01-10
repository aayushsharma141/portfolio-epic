import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { NumberTicker } from "./number-ticker";
import { cn } from "@/lib/utils";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

interface StatsRowProps {
  stats: Stat[];
  className?: string;
}

export function StatsRow({ stats, className }: StatsRowProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={cn(
        "flex items-center justify-center gap-8 md:gap-16 py-8 px-6",
        "border-t border-b border-border/30",
        className
      )}
    >
      {stats.map((stat, index) => (
        <div key={stat.label} className="text-center">
          <div className="flex items-baseline justify-center gap-1">
            <NumberTicker
              value={stat.value}
              suffix={stat.suffix}
              delay={0.3 + index * 0.1}
              className="text-3xl md:text-4xl lg:text-5xl text-foreground"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
            {stat.label}
          </p>
        </div>
      ))}
    </motion.div>
  );
}
