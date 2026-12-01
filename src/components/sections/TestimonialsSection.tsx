import { BriefcaseBusiness, Gauge, PanelsTopLeft } from 'lucide-react';

const highlights = [
  {
    icon: Gauge,
    eyebrow: 'Process improvement',
    figure: '90%',
    title: 'Less payroll processing time',
    description: 'A process improvement reported during payroll operations at SY Pharma.',
  },
  {
    icon: PanelsTopLeft,
    eyebrow: 'Digital delivery',
    figure: '01',
    title: 'Company website developed',
    description: 'Designed and built the Cross Angle Interior website alongside day-to-day operations work.',
  },
  {
    icon: BriefcaseBusiness,
    eyebrow: 'Range of experience',
    figure: '3',
    title: 'Different work environments',
    description: 'Experience spanning market research, payroll and accounts, and office operations.',
  },
];

/** Replaces unverified attributed testimonials with concrete work highlights. */
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="experience-highlights-title"
      className="section-padding bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 -right-32 w-64 h-64 border border-primary/10 rounded-full" />
        <div className="absolute -bottom-20 -left-32 w-80 h-80 border border-accent/10 rounded-full" />
      </div>

      <div className="container-custom relative">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary font-medium mb-2">Selected outcomes</p>
          <h2 id="experience-highlights-title" className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Work in Practice
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A few concrete examples from my operations and digital work.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 max-w-6xl mx-auto">
          {highlights.map(({ icon: Icon, eyebrow, figure, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-border/70 bg-card/70 p-6 md:p-8 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {eyebrow}
                </span>
                <Icon className="size-5 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-8 text-4xl md:text-5xl font-bold tracking-tight text-primary">{figure}</p>
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
