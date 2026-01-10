import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ShinyButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  className?: string;
}

export function ShinyButton({ children, className, ...props }: ShinyButtonProps) {
  return (
    <motion.button
      initial={{ "--x": "100%" } as any}
      animate={{ "--x": "-100%" } as any}
      transition={{
        repeat: Infinity,
        repeatType: "loop",
        duration: 3,
        ease: "linear",
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative px-8 py-4 font-semibold text-foreground rounded-full overflow-hidden",
        "bg-[linear-gradient(90deg,transparent,hsl(var(--brand-sky)/0.3),transparent)]",
        "bg-[length:200%_100%] bg-[position:var(--x)_0]",
        "before:absolute before:inset-0 before:rounded-full before:p-[2px]",
        "before:bg-[conic-gradient(from_var(--angle),transparent_0%,hsl(var(--brand-sky))_10%,hsl(var(--brand-accent))_20%,transparent_30%)]",
        "before:animate-[rotate-border_4s_linear_infinite]",
        "before:-z-10",
        "after:absolute after:inset-[2px] after:rounded-full after:bg-background after:-z-10",
        "shadow-[0_0_30px_hsl(var(--brand-sky)/0.3)]",
        "hover:shadow-[0_0_50px_hsl(var(--brand-sky)/0.5)]",
        "transition-shadow duration-300",
        className
      )}
      style={
        {
          "--angle": "0deg",
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
