import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

const commands: Record<string, string> = {
  'define blue_ocean': 'A market space of high complexity and high reward where competition is irrelevant.',
  'define dark_social': 'Elite, invisible networking within private enclaves vs. public advertising.',
  'define concierge_protocol': 'A service layer that removes friction and manages client anxiety, transforming delivery into experience.',
  'define hyperlocal': 'Marketing targeted within a 2-5km radius to ensure physical accessibility and community density.',
  'run growth_strategy': 'Foundation Layer → Engagement Layer → Growth Layer. Multi-touch attribution across Google, WhatsApp, and Meta.',
  'help': 'Available commands: define [term], run [strategy], clear, help',
};

const presetCommands = ['define blue_ocean', 'run growth_strategy', 'help'];

export function VocabularyTerminal() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<Array<{ type: 'command' | 'response'; text: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.toLowerCase().trim();
    setOutput((prev) => [...prev, { type: 'command', text: cmd }]);

    if (trimmed === 'clear') {
      setOutput([]);
      return;
    }

    const response = commands[trimmed] || `Command not found: "${trimmed}". Type "help" for available commands.`;
    
    setIsTyping(true);
    
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex <= response.length) {
        setOutput((prev) => {
          const newOutput = [...prev];
          const lastItem = newOutput[newOutput.length - 1];
          if (lastItem?.type === 'response') {
            newOutput[newOutput.length - 1] = { type: 'response', text: response.slice(0, charIndex) };
          } else {
            newOutput.push({ type: 'response', text: response.slice(0, charIndex) });
          }
          return newOutput;
        });
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
      }
    }, 20);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    executeCommand(input);
    setInput('');
  };

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="col-span-2 md:col-span-3 lg:col-span-4 row-span-1 lg:row-span-2
                 bg-[hsl(var(--exp-void))] border border-[hsl(var(--exp-accent)/0.3)]
                 p-4 md:p-5 font-exp-mono text-exp-accent flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-[hsl(var(--exp-border))] mb-3">
        <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-2 text-[9px] text-exp-text-secondary tracking-[0.1em]">vocabulary.sh</span>
      </div>

      {/* Output */}
      <div 
        ref={outputRef}
        className="flex-1 min-h-[100px] md:min-h-[150px] overflow-y-auto text-xs md:text-sm space-y-2 mb-3"
      >
        {output.map((item, i) => (
          <div key={i} className={cn(
            item.type === 'command' ? 'text-exp-gold' : 'text-exp-text-primary'
          )}>
            {item.type === 'command' && <span className="text-exp-gold">$ </span>}
            {item.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <span className="text-exp-gold shrink-0">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isTyping}
          className="flex-1 bg-transparent border-none outline-none text-exp-text-primary text-xs md:text-sm font-exp-mono"
          placeholder="Type a command..."
          aria-label="Terminal input"
        />
        <motion.span
          className="w-2 h-4"
          style={{ background: 'hsl(var(--exp-accent))' }}
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        />
      </form>

      {/* Preset Commands (Mobile) */}
      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[hsl(var(--exp-border))] md:hidden">
        {presetCommands.map((cmd) => (
          <button
            key={cmd}
            onClick={() => executeCommand(cmd)}
            disabled={isTyping}
            className="px-2 py-1 text-[10px] font-exp-mono
                       bg-[hsl(var(--exp-surface))] border border-[hsl(var(--exp-accent)/0.3)]
                       text-exp-text-primary hover:bg-[hsl(var(--exp-accent)/0.1)] transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
