import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";

interface NumberTickerProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  delay?: number;
  decimalPlaces?: number;
}

export function NumberTicker({
  value,
  suffix = "",
  prefix = "",
  className,
  delay = 0,
  decimalPlaces = 0,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasStarted = useRef(false);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
  });

  const display = useTransform(spring, (current) =>
    current.toLocaleString(undefined, {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    })
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      spring.set(value);
      hasStarted.current = true;
      return;
    }
    if (hasStarted.current) {
      spring.set(value);
      return;
    }

    const timeout = setTimeout(() => {
      spring.set(value);
      hasStarted.current = true;
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView, spring, value, delay, prefersReducedMotion]);

  return (
    <motion.span
      ref={ref}
      className={cn(
        "tabular-nums font-bold tracking-tight",
        className
      )}
    >
      {prefix}
      {prefersReducedMotion ? (
        <span>{value.toLocaleString(undefined, { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces })}</span>
      ) : (
        <motion.span>{display}</motion.span>
      )}
      {suffix}
    </motion.span>
  );
}
