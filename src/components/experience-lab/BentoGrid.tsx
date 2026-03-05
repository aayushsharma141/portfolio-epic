import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BentoSectionProps {
  label: string;
  index: number;
  children: ReactNode;
  id?: string;
}

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const eyebrowVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const dividerVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function BentoSection({ label, index, children, id }: BentoSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      id={id}
      className="col-span-2 md:col-span-6 lg:col-span-12"
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Divider line */}
      {index > 0 && (
        <motion.div
          className="exp-divider origin-left"
          style={{ margin: '60px 0 40px' }}
          variants={dividerVariants}
        />
      )}

      {/* Section Header - Architectural Eyebrow */}
      <div className="mb-8 mt-8 first:mt-0">
        <motion.div className="exp-section-eyebrow mb-5" variants={eyebrowVariants}>
          {String(index + 1).padStart(2, '0')} — {label}
        </motion.div>
      </div>

      {/* Section Content Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6"
        variants={sectionVariants}
      >
        {/* Wrap each child in a motion div for stagger */}
        {Array.isArray(children)
          ? children.map((child, i) => (
              <motion.div key={i} variants={childVariants} className="contents">
                {child}
              </motion.div>
            ))
          : (
              <motion.div variants={childVariants} className="contents">
                {children}
              </motion.div>
            )
        }
      </motion.div>
    </motion.div>
  );
}

interface BentoGridProps {
  children: ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <section
      className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5 lg:gap-6 
                 px-6 sm:px-10 md:px-16 lg:px-20 py-16 md:py-24 lg:py-32 
                 max-w-[1600px] mx-auto"
    >
      {children}
    </section>
  );
}
