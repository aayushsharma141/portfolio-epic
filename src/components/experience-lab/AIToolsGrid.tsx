import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sparkles, Video, Code, Bot, Users, Camera } from 'lucide-react';

const tools = [
  { name: 'Google Whisk', description: 'Photorealistic 3D renders for luxury concepts', icon: Sparkles },
  { name: 'Veo Flow', description: '30 FPS buttery smooth video transitions', icon: Video },
  { name: 'Anti-Gravity', description: 'Rapid prototyping of complex code structures', icon: Code },
  { name: 'Lindy', description: 'Autonomous AI employees for workflow automation', icon: Bot },
  { name: 'Attio', description: 'AI-native CRM for high-value relationships', icon: Users },
  { name: 'HeyGen', description: 'Personalized video outreach at scale', icon: Camera },
];

export function AIToolsGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < 100) {
      const pullStrength = (100 - distance) / 100;
      setMousePosition({
        x: distanceX * pullStrength * 0.3,
        y: distanceY * pullStrength * 0.3,
      });
      setHoveredIndex(index);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="col-span-2 md:col-span-3 lg:col-span-4 row-span-1 lg:row-span-2
                 exp-glass-card p-4 md:p-6"
    >
      <h3 className="text-xs md:text-sm uppercase tracking-wider text-exp-text-secondary mb-4">
        AI Tools & Tech Stack
      </h3>
      
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          const isHovered = hoveredIndex === index;

          return (
            <motion.div
              key={tool.name}
              className={cn(
                'aspect-square rounded-xl flex flex-col items-center justify-center p-2 md:p-3 cursor-pointer',
                'bg-white/5 border border-white/10 transition-all duration-300',
                isHovered && 'bg-gradient-to-br from-exp-purple-dark to-exp-purple-electric border-exp-cyan shadow-lg shadow-exp-cyan/30'
              )}
              style={{
                transform: isHovered 
                  ? `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`
                  : 'translate(0, 0) scale(1)',
              }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setMousePosition({ x: 0, y: 0 });
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className={cn(
                'w-6 h-6 md:w-8 md:h-8 mb-1 md:mb-2 transition-colors',
                isHovered ? 'text-exp-cyan' : 'text-exp-text-secondary'
              )} />
              <span className={cn(
                'text-[10px] md:text-xs text-center leading-tight transition-colors',
                isHovered ? 'text-white' : 'text-exp-text-secondary'
              )}>
                {tool.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
