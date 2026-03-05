import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRef, useState, useCallback } from "react";

interface SonarVisualProps {
  className?: string;
}

export function SonarVisual({ className }: SonarVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("relative w-full h-full flex items-center justify-center", className)}
    >
      {/* Mouse-follow glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 220px at ${mousePos.x}% ${mousePos.y}%, hsl(var(--brand-sky) / 0.18) 0%, hsl(var(--brand-sky) / 0.06) 40%, transparent 70%)`,
        }}
      />
      {/* Outer rotating dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-brand-sky/20"
      />
      
      {/* Second rotating ring - opposite direction */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute w-[75%] h-[75%] rounded-full border border-brand-sky/15"
      />
      
      {/* Third rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[60%] h-[60%] rounded-full border border-dashed border-brand-sky/25"
      />

      {/* Pulsing rings (sonar effect) */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.4, opacity: 0.8 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1,
            ease: "easeOut",
          }}
          className="absolute w-[50%] h-[50%] rounded-full border border-brand-sky/40"
        />
      ))}

      {/* Core sphere/globe with particles */}
      <div className="relative w-[40%] h-[40%]">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-brand-sky/20 blur-2xl" />
        
        {/* Main sphere */}
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative w-full h-full rounded-full overflow-hidden"
          style={{
            background: `
              radial-gradient(circle at 30% 30%, hsl(var(--brand-sky) / 0.4), transparent 50%),
              radial-gradient(circle at 70% 70%, hsl(var(--brand-accent) / 0.3), transparent 50%),
              linear-gradient(135deg, hsl(var(--brand-sky) / 0.1), hsl(var(--brand-accent) / 0.05))
            `,
            boxShadow: `
              inset 0 0 60px hsl(var(--brand-sky) / 0.2),
              0 0 40px hsl(var(--brand-sky) / 0.3)
            `,
          }}
        >
          {/* Particle dots on sphere */}
          {Array.from({ length: 50 }).map((_, i) => {
            const angle = (i / 50) * Math.PI * 2;
            const radius = 40 + Math.random() * 10;
            const x = 50 + Math.cos(angle) * radius * (0.3 + Math.random() * 0.7);
            const y = 50 + Math.sin(angle) * radius * (0.3 + Math.random() * 0.7);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="absolute w-1 h-1 rounded-full bg-brand-sky"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Floating labels */}
      {/* Floating labels — hidden on mobile to prevent overlap with hero text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-[15%] left-0 hidden md:flex items-center gap-2"
      >
        <div className="w-8 h-px bg-gradient-to-r from-transparent to-brand-sky/50" />
        <span className="text-xs text-muted-foreground font-mono">Web Development</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute top-[25%] right-0 hidden md:flex items-center gap-2"
      >
        <span className="text-xs text-muted-foreground font-mono">Digital Strategy</span>
        <div className="w-8 h-px bg-gradient-to-l from-transparent to-brand-sky/50" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="absolute bottom-[20%] left-[15%] hidden md:flex items-center gap-2"
      >
        <div className="w-6 h-px bg-brand-sky/50" />
        <span className="text-xs text-muted-foreground font-mono">Growth</span>
      </motion.div>
    </div>
  );
}
