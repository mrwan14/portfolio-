import { GraduationCap, Languages } from 'lucide-react';
import { Section, SectionHeading } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { EDUCATION, LANGUAGES } from '@/data/site';

const iconWrap =
  'grid place-items-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300';
const label = 'text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500';

export function EducationSection() {
  return (
    <Section className="border-t border-white/[0.06]">
      <Reveal>
        <SectionHeading eyebrow="Background" title="Education & languages" />
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Reveal delayMs={40} className="h-full">
          <div className="h-full rounded-2xl border border-white/[0.08] bg-zinc-950 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <span className={iconWrap}>
                <GraduationCap className="w-4 h-4" aria-hidden />
              </span>
              <p className={label}>Education</p>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
              {EDUCATION.degree}
            </h3>
            <p className="text-zinc-300 leading-relaxed mt-1.5">{EDUCATION.school}</p>
            <p className="text-sm text-zinc-500 mt-1 tabular-nums">{EDUCATION.dates}</p>
            <p className="text-sm text-zinc-400 mt-5 pt-5 border-t border-white/[0.06]">
              {EDUCATION.project}
            </p>
          </div>
        </Reveal>
        <Reveal delayMs={100} className="h-full">
          <div className="h-full rounded-2xl border border-white/[0.08] bg-zinc-950 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <span className={iconWrap}>
                <Languages className="w-4 h-4" aria-hidden />
              </span>
              <p className={label}>Languages</p>
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="text-white font-medium">{lang.name}</span>
                  <span className="text-sm text-zinc-400">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
