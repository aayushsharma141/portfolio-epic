import { Marquee } from '@/components/ui/marquee';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

// Tools and technologies for marquee
const toolsRow1 = [
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'MS Excel', icon: '📊' },
  { name: 'Tally', icon: '📈' },
  { name: 'Canva', icon: '🖼️' },
];

const toolsRow2 = [
  { name: 'Google Workspace', icon: '☁️' },
  { name: 'VS Code', icon: '💻' },
  { name: 'WhatsApp Business', icon: '💬' },
  { name: 'MS Word', icon: '📝' },
  { name: 'Email Marketing', icon: '📧' },
  { name: 'Framer Motion', icon: '🎬' },
];

interface ToolCardProps {
  name: string;
  icon: string;
}

function ToolCard({ name, icon }: ToolCardProps) {
  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-brand-sky/30 hover:bg-card/80 transition-all duration-300 group cursor-default">
      <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-300">
        {icon}
      </span>
      <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
        {name}
      </span>
    </div>
  );
}

export function ClientMarquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 relative overflow-hidden" ref={ref}>
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-sky/[0.02] to-transparent pointer-events-none" />
      
      <div className="container-custom mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-brand-sky font-medium text-sm uppercase tracking-wider mb-2">
            Tools & Technologies
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold">
            Tech Stack I <span className="font-serif italic text-brand-sky">Work With</span>
          </h3>
        </motion.div>
      </div>

      {/* Marquee Row 1 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Marquee pauseOnHover className="[--duration:35s] mb-4">
          {toolsRow1.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Marquee>
      </motion.div>

      {/* Marquee Row 2 - Reverse direction */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Marquee reverse pauseOnHover className="[--duration:40s]">
          {toolsRow2.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </Marquee>
      </motion.div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
    </section>
  );
}
