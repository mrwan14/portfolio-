import { Section, SectionHeading } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { EXPERIENCE_ROLES } from '@/data/site';
import { cn } from '@/lib/utils';

export function ExperienceImpactSection() {
  return (
    <Section id="experience" className="border-t border-white/[0.06]">
      <Reveal>
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="Shipping production web and mobile products across SaaS, education, e-commerce, travel and marketplaces."
        />
      </Reveal>

      <ol className="relative space-y-6">
        <span
          className="absolute left-[7px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-400/50 via-white/[0.08] to-transparent hidden sm:block"
          aria-hidden
        />
        {EXPERIENCE_ROLES.map((role, i) => (
          <li key={`${role.company}-${role.dates}`}>
            <Reveal delayMs={i * 80}>
              <article className="relative sm:pl-12">
                <span
                  className={cn(
                    'absolute left-0 top-7 hidden sm:grid place-items-center w-[15px] h-[15px] rounded-full border bg-black',
                    role.current ? 'border-emerald-400/70' : 'border-white/20'
                  )}
                  aria-hidden
                >
                  <span
                    className={cn(
                      'w-[7px] h-[7px] rounded-full',
                      role.current
                        ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]'
                        : 'bg-zinc-500'
                    )}
                  />
                </span>
                <div
                  className={cn(
                    'rounded-2xl border p-6 md:p-8 transition-colors',
                    role.current
                      ? 'border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.05] via-zinc-950 to-zinc-950'
                      : 'border-white/[0.08] bg-zinc-950 hover:border-white/[0.12]'
                  )}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-6 mb-5">
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
                        {role.title}
                      </h3>
                      <p className="text-zinc-300 font-medium mt-0.5">{role.company}</p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {role.current && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 rounded-full px-2.5 py-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden />
                          Current
                        </span>
                      )}
                      <p className="text-sm text-zinc-400 tabular-nums">{role.dates}</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-[15px] text-zinc-400 leading-relaxed">
                        <span
                          className="mt-[9px] h-1 w-1 rounded-full bg-zinc-500 shrink-0"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
