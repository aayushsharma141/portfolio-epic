import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, Wrench } from 'lucide-react';
import { workExperience, tools } from '@/data/portfolio';

const chapterSkills: Record<string, string[]> = {
  '1': ['Office operations', 'Vendor coordination', 'Documentation', 'Website development'],
  '2': ['Payroll', 'Accounts payable & receivable', 'Process improvement', 'Financial reporting'],
  '3': ['Market research', 'Data analysis', 'Email campaigns', 'Lead generation'],
};

const chapterLabels: Record<string, string> = {
  '1': 'Operations & digital',
  '2': 'Payroll & process',
  '3': 'Research & communication',
};

export function SkillsSection() {
  const chapters = [...workExperience].reverse();

  return (
    <section id="skills" className="relative overflow-hidden bg-card py-24 text-foreground md:py-32">
      <div className="container-custom relative">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <header className="lg:sticky lg:top-28 lg:h-fit">
            <p className="mb-5 flex items-center gap-3 font-exp-mono text-[11px] uppercase tracking-[0.2em] text-brand-sky">
              <span className="h-px w-8 bg-brand-sky" aria-hidden="true" />
              Career in chapters · 2020—2025
            </p>
            <h2 className="max-w-xl font-exp-serif text-5xl font-normal leading-[0.98] tracking-[-0.035em] md:text-6xl xl:text-7xl">
              My work has never been just <em className="text-brand-sky">one thing.</em>
            </h2>
            <p className="mt-7 max-w-md text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              Research taught me to notice patterns. Payroll taught me to respect the details. Building for the web lets me bring both together in something people can actually use.
            </p>
            <a href="#projects" className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-brand-sky/50 pb-1 text-sm font-medium text-foreground transition-colors hover:border-brand-sky hover:text-brand-sky focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky">
              See what that looks like <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </header>

          <aside className="relative" aria-labelledby="skills-thread-title">
            <p id="skills-thread-title" className="mb-7 font-exp-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">The thread through it all</p>
            <div className="absolute bottom-5 left-[19px] top-14 w-px bg-gradient-to-b from-brand-sky/70 via-border to-transparent" aria-hidden="true" />
            <ol className="space-y-3">
              {chapters.map((experience, index) => {
                const isPayrollChapter = experience.id === '2';
                const chapterNumber = String(index + 1).padStart(2, '0');

                return (
                  <li key={experience.id} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 pb-8 last:pb-0 md:grid-cols-[48px_minmax(0,1fr)] md:gap-6">
                    <span className="relative z-10 mt-1 grid size-10 place-items-center rounded-full border border-brand-sky/45 bg-card font-exp-mono text-[10px] text-brand-sky md:size-10">
                      {chapterNumber}
                    </span>
                    <article className="border-b border-border/50 pb-8 last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-exp-mono text-[10px] uppercase tracking-[0.16em] text-brand-sky">{experience.startDate}</span>
                        <span className="h-px w-5 bg-border" aria-hidden="true" />
                        <span className="text-xs text-muted-foreground">{experience.company}</span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="font-exp-serif text-3xl font-normal leading-tight md:text-4xl">{chapterLabels[experience.id]}</h3>
                        {isPayrollChapter && (
                          <div className="flex items-baseline gap-2" aria-label="Payroll processing time reduced by 90 percent">
                            <span className="font-exp-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">time saved</span>
                            <span className="font-exp-serif text-3xl text-brand-sky">90%</span>
                          </div>
                        )}
                      </div>

                      <p className="mt-1 text-xs font-medium text-foreground/70">{experience.title}</p>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{experience.description}</p>

                      {experience.id === '1' && (
                        <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-foreground/85">
                          <Code2 size={15} className="mt-1 shrink-0 text-brand-sky" aria-hidden="true" />
                          One part of the role I especially enjoyed: designing and building the company website.
                        </p>
                      )}

                      <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2" aria-label={`${chapterLabels[experience.id]} skills`}>
                        {(chapterSkills[experience.id] ?? []).map((skill) => (
                          <li key={skill} className="rounded-full border border-border/70 px-3 py-1.5 text-[11px] text-foreground/75">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>

        <div className="mt-20 border-y border-border/50 py-6 md:mt-24 md:flex md:items-center md:gap-8">
          <div className="mb-4 flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground md:mb-0">
            <Wrench size={14} className="text-brand-sky" aria-hidden="true" />
            In my toolkit
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 md:gap-x-7" aria-label="Tools I use">
            {tools.map((tool) => (
              <li key={tool.name} className="text-sm text-foreground/75 transition-colors hover:text-brand-sky">{tool.name}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">Still learning, still building. If you have a problem that could use a thoughtful pair of hands, I’d like to hear about it.</p>
          <a href="#contact" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-brand-sky px-5 text-sm font-semibold text-brand-dark transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky sm:self-auto">
            Start a conversation <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
