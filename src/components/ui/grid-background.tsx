import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  gridColor?: string;
}

export function GridBackground({ className, gridColor }: GridBackgroundProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Main grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(${gridColor || 'hsl(var(--foreground))'} 1px, transparent 1px),
            linear-gradient(90deg, ${gridColor || 'hsl(var(--foreground))'} 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* Perspective grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(${gridColor || 'hsl(var(--foreground))'} 1px, transparent 1px),
            linear-gradient(90deg, ${gridColor || 'hsl(var(--foreground))'} 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top',
        }}
      />
      
      {/* Radial mask for fade effect */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 0%, hsl(var(--background)) 70%),
            linear-gradient(to bottom, transparent 0%, hsl(var(--background)) 90%)
          `,
        }}
      />
    </div>
  );
}
