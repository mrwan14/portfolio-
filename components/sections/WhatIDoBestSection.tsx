import { Code2, Database, Palette, Rocket, type LucideIcon } from 'lucide-react';
import { Section, SectionHeading } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { TECHNICAL_SKILLS } from '@/data/site';

const ICONS: Record<string, LucideIcon> = {
  Core: Code2,
  'UI & Styling': Palette,
  'State & Data': Database,
  'Backend & Delivery': Rocket,
};

export function WhatIDoBestSection() {
  return (
    <Section id="skills" className="border-t border-white/[0.06] bg-zinc-950/40">
      <Reveal>
        <SectionHeading
          eyebrow="Toolkit"
          title="Technical skills"
          description="The stack I use to take products from first commit to production, on web and mobile."
        />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TECHNICAL_SKILLS.map((group, i) => {
          const Icon = ICONS[group.category] ?? Code2;
          return (
            <Reveal key={group.category} delayMs={(i % 2) * 70} className="h-full">
              <div className="h-full rounded-2xl border border-white/[0.08] bg-zinc-950 p-6 md:p-7 transition-colors hover:border-white/[0.14]">
                <div className="flex items-center gap-3 mb-5">
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-300">
                    <Icon className="w-4 h-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-white tracking-tight">
                    {group.category}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-zinc-300 bg-white/[0.03] border border-white/[0.07] rounded-lg px-2.5 py-1 transition-colors hover:border-emerald-400/30 hover:text-white hover:bg-emerald-400/[0.05]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
