import React, { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

interface GradientCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  link?: string;
  linkText?: string;
  coverImage?: string;
  category?: string;
  metrics?: { label: string; value: string }[];
  technologies?: string[];
}

/**
 * Premium gradient card with 3D mouse-tracking tilt, glassmorphism border glow,
 * and diagonal light sweep effect.
 * Phase 5: Enhanced with TiltCard-style tracking + sweep animation.
 */
export function GradientCard({
  title,
  description,
  icon,
  link,
  linkText = "Learn More",
  coverImage,
  category,
  metrics,
  technologies,
}: GradientCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = x - rect.width / 2;
    const centerY = y - rect.height / 2;
    const rotateX = -(centerY / rect.height) * 10;
    const rotateY = (centerX / rect.width) * 10;
    setRotation({ x: rotateX, y: rotateY });
    setMousePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  }, [prefersReducedMotion]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
    setMousePos({ x: 50, y: 50 });
  }, []);

  return (
    <div className="relative group" style={{ perspective: "1000px" }}>
      <motion.div
        ref={cardRef}
        animate={prefersReducedMotion ? undefined : {
          rotateX: rotation.x,
          rotateY: rotation.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onMouseEnter={() => { if (!prefersReducedMotion) setIsHovered(true); }}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className={`relative w-full rounded-3xl overflow-hidden ${link ? 'cursor-pointer' : 'cursor-default'}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Diagonal light sweep effect */}
        <motion.div
          className="absolute inset-0 z-40 pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: `linear-gradient(
              105deg,
              transparent 30%,
              hsl(var(--primary) / 0.08) 45%,
              hsl(var(--primary) / 0.15) 50%,
              hsl(var(--primary) / 0.08) 55%,
              transparent 70%
            )`,
            transform: isHovered ? 'translateX(0%)' : 'translateX(-100%)',
            transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        />

        {/* Mouse-tracking radial glow (glassmorphism border) */}
        <motion.div
          className="absolute inset-0 z-35 pointer-events-none rounded-3xl"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(
              400px circle at ${mousePos.x}% ${mousePos.y}%,
              hsl(var(--primary) / 0.12),
              transparent 60%
            )`,
          }}
        />

        {/* Glass reflection overlay */}
        <div
          className="absolute inset-0 z-30 pointer-events-none opacity-30"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.05) 50%, transparent 55%)",
          }}
        />

        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-card via-card to-background z-0" />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 z-10 opacity-[0.015] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Primary glow effect */}
        <motion.div
          animate={{ opacity: isHovered ? 0.2 : 0.05 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-4/5 h-40 bg-primary rounded-full blur-[60px] z-0"
        />

        {/* Secondary glow */}
        <motion.div
          animate={{ opacity: isHovered ? 0.25 : 0.08 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-primary/60 rounded-full blur-[80px] z-0"
        />

        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20" />
        <motion.div
          animate={{ opacity: isHovered ? 0.7 : 0.2 }}
          className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-primary blur-sm z-20"
        />

        {/* Card content */}
        <div className="relative z-20 p-6 md:p-8 min-h-[320px] flex flex-col">
          {/* Category badge */}
          {category && (
            <span className="inline-flex self-start px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
              {category}
            </span>
          )}

          {/* Cover image */}
          {coverImage && (
            <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-border/30">
              <img
                src={coverImage}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
            </div>
          )}

          {/* Icon */}
          {icon && (
            <div className="relative w-14 h-14 rounded-2xl mb-5 flex items-center justify-center bg-card/80 border border-border/50 shadow-lg">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
              <div className="relative z-10 text-primary">{icon}</div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 line-clamp-3">
              {description}
            </p>
          </div>

          {/* Metrics */}
          {metrics && metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-3 mb-5">
              {metrics.slice(0, 4).map((metric, i) => (
                <div
                  key={i}
                  className="text-center p-3 rounded-xl bg-secondary/50 border border-border/30"
                >
                  <p className="font-bold text-primary text-sm">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Technologies */}
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-full bg-secondary/50 text-muted-foreground border border-border/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Link */}
          {link && (
            <motion.a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/link mt-auto pt-4 border-t border-border/30"
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
            >
              {linkText}
              <ExternalLink className="size-4 transition-transform group-hover/link:translate-x-1" />
            </motion.a>
          )}
        </div>

        {/* Glassmorphism border — glows on hover following mouse */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none z-30 transition-all duration-300"
          style={{
            border: isHovered
              ? '1px solid hsl(var(--primary) / 0.3)'
              : '1px solid hsl(var(--border) / 0.5)',
            boxShadow: isHovered
              ? `0 0 30px -5px hsl(var(--primary) / 0.15), inset 0 0 30px -10px hsl(var(--primary) / 0.05)`
              : 'none',
          }}
        />
      </motion.div>
    </div>
  );
}
