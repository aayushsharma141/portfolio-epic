import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '@/data/portfolio';

const workThread = [
  { verb: 'Notice', detail: 'research, people, patterns' },
  { verb: 'Organize', detail: 'payroll, records, daily operations' },
  { verb: 'Make', detail: 'websites and digital experiences' },
];

/** An editorial introduction built around the real overlap in Aayush's experience. */
export function HeroSection() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden border-b border-border/70 bg-background">
      <div className="container-custom px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-12 lg:pb-24">
        <div className="mb-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border/70 pt-4 sm:mb-20">
          <p className="font-exp-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
            Aayush Sharma <span className="px-2 text-primary">/</span> Operations &amp; digital work
          </p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <MapPin size={14} className="text-primary" aria-hidden="true" />
            {personalInfo.location}
            <span className="mx-1 text-border" aria-hidden="true">·</span>
            {personalInfo.availability}
          </p>
        </div>

        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(240px,0.45fr)] lg:gap-20">
          <div>
            <p className="mb-5 font-exp-mono text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs">
              A little bit of order. A little bit of making.
            </p>
            <h1 id="home-title" className="max-w-5xl text-balance font-exp-serif text-[clamp(3.35rem,9.6vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.045em] text-foreground">
              I make work
              <span className="block pl-[0.55em] italic text-primary">run smoother.</span>
              <span className="mt-2 block text-[0.58em] leading-[1.05] tracking-[-0.02em] text-foreground/75 sm:mt-4">
                Then build what comes next.
              </span>
            </h1>

            <div className="mt-9 grid gap-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-10">
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                I’m an operations professional and web creator. My work has moved from market research and payroll to running office systems and building a company website. I like finding the snag in the process—and making the next step clearer.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end">
                <Link to="/portfolio" className="inline-flex min-h-11 items-center gap-2 border-b border-primary/50 pb-1 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  See selected work <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Get in touch <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <aside className="relative border-l border-border/80 pb-1 pl-6 sm:pl-8 lg:mb-2" aria-label="The thread across my work">
            <p className="mb-7 font-exp-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">The thread through it all</p>
            <ol className="space-y-6">
              {workThread.map(({ verb, detail }, index) => (
                <li key={verb} className="relative">
                  <span className="absolute -left-[29px] top-[0.42rem] size-1.5 rounded-full bg-primary ring-4 ring-background sm:-left-[37px]" aria-hidden="true" />
                  <span className="mr-2 font-exp-mono text-[10px] text-primary/75">0{index + 1}</span>
                  <span className="font-exp-serif text-2xl leading-none text-foreground">{verb}</span>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ol>
            <Link to="/about" className="mt-8 inline-flex min-h-10 items-center gap-2 text-xs font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              A little more about me <ArrowDownRight size={14} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
