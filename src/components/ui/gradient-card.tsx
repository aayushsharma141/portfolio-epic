import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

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
 * Premium gradient card with 3D mouse-tracking effect
 * Features glass reflection, noise texture, and animated glow
 * Adapted from Aceternity UI for React/Vite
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
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  // Handle mouse movement for 3D effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / rect.height) * 8;
      const rotateY = (x / rect.width) * 8;
      setRotation({ x: rotateX, y: rotateY });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div className="relative group" style={{ perspective: "1000px" }}>
      <motion.div
        ref={cardRef}
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className="relative w-full rounded-3xl overflow-hidden cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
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
          animate={{ opacity: isHovered ? 0.15 : 0.05 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-4/5 h-40 bg-primary rounded-full blur-[60px] z-0"
        />

        {/* Secondary glow */}
        <motion.div
          animate={{ opacity: isHovered ? 0.2 : 0.08 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-primary/60 rounded-full blur-[80px] z-0"
        />

        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20" />
        <motion.div
          animate={{ opacity: isHovered ? 0.6 : 0.2 }}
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
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
              whileHover={{ x: 4 }}
            >
              {linkText}
              <ExternalLink className="size-4 transition-transform group-hover/link:translate-x-1" />
            </motion.a>
          )}
        </div>

        {/* Border */}
        <div className="absolute inset-0 rounded-3xl border border-border/50 pointer-events-none z-30" />
      </motion.div>
    </div>
  );
}
