import { useState, useRef, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sparkles, Video, Code, Bot, Users, Camera, type LucideIcon } from 'lucide-react';
import { AIToolModal } from './AIToolModal';

interface Tool {
  name: string;
  description: string;
  icon: LucideIcon;
  useCase: string;
  link?: string;
  layer: string;
}

const tools: Tool[] = [
  { 
    name: 'Google Whisk', 
    description: 'Photorealistic 3D renders for luxury concepts', 
    icon: Sparkles,
    useCase: 'Creating high-fidelity mockups for interior design presentations and real estate marketing materials before physical production.',
    link: 'https://labs.google/fx/tools/whisk',
    layer: 'Creative AI',
  },
  { 
    name: 'Veo Flow', 
    description: '30 FPS buttery smooth video transitions', 
    icon: Video,
    useCase: 'Generating cinematic transitions for social media content and promotional videos that capture attention in the first 3 seconds.',
    layer: 'Creative AI',
  },
  { 
    name: 'Anti-Gravity', 
    description: 'Rapid prototyping of complex code structures', 
    icon: Code,
    useCase: 'Scaffolding full-stack applications and automating repetitive coding patterns to ship features 10x faster.',
    layer: 'Development',
  },
  { 
    name: 'Lindy', 
    description: 'Autonomous AI employees for workflow automation', 
    icon: Bot,
    useCase: 'Managing lead qualification, appointment scheduling, and follow-up sequences without human intervention.',
    link: 'https://lindy.ai',
    layer: 'Automation',
  },
  { 
    name: 'Attio', 
    description: 'AI-native CRM for high-value relationships', 
    icon: Users,
    useCase: 'Tracking client relationships with automatic enrichment and predictive scoring for high-value opportunities.',
    link: 'https://attio.com',
    layer: 'Operations',
  },
  { 
    name: 'HeyGen', 
    description: 'Personalized video outreach at scale', 
    icon: Camera,
    useCase: 'Creating personalized video messages for prospects using AI avatars, achieving 3x higher response rates.',
    link: 'https://heygen.com',
    layer: 'Outreach',
  },
];

export function AIToolsGrid() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="col-span-2 md:col-span-3 lg:col-span-8 row-span-1 lg:row-span-2"
    >
      <div className="exp-section-eyebrow mb-4">
        AI Tools & Tech Stack
      </div>

      {/* Stack grid - matching HTML tech stack style */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-[1px]"
        style={{ background: 'hsl(var(--exp-border))', border: '1px solid hsl(var(--exp-border))' }}
      >
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <button
              key={tool.name}
              className="exp-stack-cell text-left cursor-pointer"
              onClick={() => setSelectedTool(tool)}
              aria-label={`Learn more about ${tool.name}`}
            >
              <div className="font-exp-mono text-[8px] tracking-[0.2em] uppercase text-exp-accent mb-3">
                {tool.layer}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-exp-text-secondary" />
                <span className="font-exp-sans text-sm font-bold text-exp-text-primary">
                  {tool.name}
                </span>
              </div>
              <p className="font-exp-serif text-xs text-exp-text-secondary leading-relaxed">
                {tool.description}
              </p>
              <span className="inline-block mt-3 px-2 py-0.5 border border-[hsl(var(--exp-dim))]
                             font-exp-mono text-[8px] tracking-[0.1em] uppercase text-exp-text-secondary">
                View Details
              </span>
            </button>
          );
        })}
      </div>

      <AIToolModal
        isOpen={!!selectedTool}
        onClose={() => setSelectedTool(null)}
        tool={selectedTool}
      />
    </motion.div>
  );
}
