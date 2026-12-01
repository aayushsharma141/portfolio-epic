import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/components/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface Node {
  id: string;
  label: string;
  layer: 'core' | 'foundation' | 'engagement' | 'growth';
  angle: number;
  description: string;
}

const nodes: Node[] = [
  { id: 'core', label: 'DJFC Brand', layer: 'core', angle: 0, description: 'Central brand identity & positioning' },
  { id: 'gbp', label: 'Google Business', layer: 'foundation', angle: 0, description: 'Local search visibility & reviews' },
  { id: 'website', label: 'Website', layer: 'foundation', angle: 180, description: 'Conversion-optimized landing pages' },
  { id: 'whatsapp', label: 'WhatsApp', layer: 'engagement', angle: 45, description: 'Community building & direct engagement' },
  { id: 'instagram', label: 'Instagram', layer: 'engagement', angle: 135, description: 'Visual storytelling & social proof' },
  { id: 'challenges', label: 'Challenges', layer: 'engagement', angle: 225, description: 'Gamification for retention & virality' },
  { id: 'events', label: 'Events', layer: 'engagement', angle: 315, description: 'Offline touchpoints & community' },
  { id: 'meta', label: 'Meta Ads', layer: 'growth', angle: 30, description: 'Paid acquisition at scale' },
  { id: 'influencers', label: 'Influencers', layer: 'growth', angle: 90, description: 'Trust transfer & reach expansion' },
  { id: 'referrals', label: 'Referrals', layer: 'growth', angle: 150, description: 'Word-of-mouth growth engine' },
  { id: 'seo', label: 'SEO', layer: 'growth', angle: 210, description: 'Organic traffic & authority' },
  { id: 'email', label: 'Email', layer: 'growth', angle: 270, description: 'Nurture sequences & retention' },
  { id: 'pr', label: 'PR', layer: 'growth', angle: 330, description: 'Media coverage & credibility' },
];

const layerColors = {
  core: { text: 'text-white' },
  foundation: { text: 'text-exp-accent2' },
  engagement: { text: 'text-exp-gold' },
  growth: { text: 'text-exp-accent' },
};

const layerRadii = { core: 0, foundation: 70, engagement: 120, growth: 170 };

export function EcosystemGraph() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const getNodePosition = (node: Node) => {
    const radius = layerRadii[node.layer];
    const angleRad = (node.angle * Math.PI) / 180;
    return { x: 200 + radius * Math.cos(angleRad), y: 200 + radius * Math.sin(angleRad) };
  };

  const coreNode = nodes.find(n => n.layer === 'core')!;
  const otherNodes = nodes.filter(n => n.layer !== 'core');

  useEffect(() => {
    if (prefersReducedMotion) return;
    const svg = svgRef.current;
    if (!svg) return;

    const lines = svg.querySelectorAll<SVGLineElement>('.eco-line');
    const rings = svg.querySelectorAll<SVGCircleElement>('.eco-ring');

    const ctx = gsap.context(() => {
      lines.forEach((line, i) => {
        const length = Math.sqrt(
          Math.pow(parseFloat(line.getAttribute('x2')!) - parseFloat(line.getAttribute('x1')!), 2) +
          Math.pow(parseFloat(line.getAttribute('y2')!) - parseFloat(line.getAttribute('y1')!), 2)
        );
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 0.8,
          delay: i * 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      rings.forEach((ring, i) => {
        gsap.fromTo(
          ring,
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: 0.3 + i * 0.1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef.current!);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="col-span-2 md:col-span-4 lg:col-span-6 row-span-2 lg:row-span-3
                 border border-[hsl(var(--exp-border))] bg-[hsl(var(--exp-surface))]
                 p-4 md:p-6 relative overflow-hidden"
    >
      <div className="exp-section-eyebrow mb-2">
        Ecosystem Strategy
      </div>

      <div className="relative w-full aspect-square max-w-[400px] mx-auto">
        <svg ref={svgRef} viewBox="0 0 400 400" className="w-full h-full">
          {otherNodes.map((node) => {
            const pos = getNodePosition(node);
            const isActive = hoveredNode === node.id || selectedNode === node.id;
            return (
              <line
                key={`line-${node.id}`}
                className="eco-line"
                x1={200} y1={200} x2={pos.x} y2={pos.y}
                stroke={isActive ? 'hsl(8, 66%, 47%)' : 'rgba(255,255,255,0.1)'}
                strokeWidth={isActive ? 2 : 1}
              />
            );
          })}

          {[70, 120, 170].map((radius) => (
            <circle
              key={radius}
              className="eco-ring"
              cx={200} cy={200} r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={1}
            />
          ))}

          <motion.circle
            cx={200} cy={200} r={35}
            fill="url(#coreGlow)"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          <defs>
            <radialGradient id="coreGlow">
              <stop offset="0%" stopColor="hsl(8, 66%, 47%)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(33, 42%, 61%)" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        <motion.button
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                     w-16 h-16 md:w-20 md:h-20 rounded-full
                     flex items-center justify-center text-white font-exp-sans font-bold text-xs md:text-sm
                     shadow-lg cursor-pointer hover:scale-110 transition-transform duration-300"
          style={{ background: 'linear-gradient(135deg, hsl(var(--exp-accent)), hsl(var(--exp-gold)))' }}
          onClick={() => setSelectedNode(selectedNode === 'core' ? null : 'core')}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-center leading-tight">DJFC<br/>Brand</span>
        </motion.button>

        {otherNodes.map((node, index) => {
          const pos = getNodePosition(node);
          const isActive = hoveredNode === node.id || selectedNode === node.id;
          const colors = layerColors[node.layer];

          return (
            <motion.button
              key={node.id}
              className={cn(
                'absolute w-12 h-12 md:w-14 md:h-14 rounded-full',
                'flex items-center justify-center font-exp-mono text-[9px] md:text-[10px]',
                'border border-[hsl(var(--exp-border))] cursor-pointer',
                'bg-[hsl(var(--exp-surface))]',
                colors.text,
                isActive && 'ring-2 ring-[hsl(var(--exp-accent))] scale-110 shadow-lg',
                'transition-all duration-300'
              )}
              style={{
                left: `${(pos.x / 400) * 100}%`,
                top: `${(pos.y / 400) * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-center leading-tight">{node.label}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatedTooltip node={nodes.find(n => n.id === (hoveredNode || selectedNode))} />

      <div className="flex flex-wrap justify-center gap-3 mt-4 font-exp-mono text-[9px] tracking-[0.1em] uppercase">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ background: 'hsl(var(--exp-accent2))' }} />
          <span className="text-exp-text-secondary">Foundation</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ background: 'hsl(var(--exp-gold))' }} />
          <span className="text-exp-text-secondary">Engagement</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ background: 'hsl(var(--exp-accent))' }} />
          <span className="text-exp-text-secondary">Growth</span>
        </span>
      </div>
    </div>
  );
}

function AnimatedTooltip({ node }: { node?: Node }) {
  if (!node) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute bottom-4 left-4 right-4 p-3 bg-[hsl(var(--exp-void))] border border-[hsl(var(--exp-border))]"
    >
      <p className="text-exp-accent font-exp-sans font-semibold text-sm">{node.label}</p>
      <p className="text-exp-text-secondary font-exp-serif text-xs mt-1">{node.description}</p>
    </motion.div>
  );
}
