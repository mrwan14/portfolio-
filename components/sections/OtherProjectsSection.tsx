import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Section, SectionHeading } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { hasLiveUrl, type Project } from '@/data/projects';

type OtherProjectsSectionProps = {
  projects: Project[];
};

function linkLabel(url: string) {
  return url.includes('github.com') ? 'Screenshots' : 'Live';
}

function OtherProjectCard({ project }: { project: Project }) {
  const live = hasLiveUrl(project);

  return (
    <article className="group h-full flex flex-col rounded-xl border border-white/[0.08] bg-zinc-950 p-5 sm:p-6 transition-colors duration-200 hover:border-white/[0.14] hover:bg-zinc-900/50">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <div className="min-w-0">
          <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
            {project.title}
          </h3>
          {project.role && <p className="text-xs font-medium text-zinc-500 mt-0.5">{project.role}</p>}
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="text-[11px] font-medium uppercase tracking-wider text-emerald-300/80 bg-emerald-400/[0.06] border border-emerald-400/15 rounded-full px-2 py-0.5"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-zinc-400 leading-relaxed mt-3">{project.tagline}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.techStack.map((item) => (
          <li
            key={item}
            className="text-xs text-zinc-400 bg-white/[0.03] border border-white/[0.06] rounded-md px-2 py-0.5"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5 flex items-center gap-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-zinc-200 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        >
          Details
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
          <span className="sr-only">: {project.title}</span>
        </Link>
        {live ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-emerald-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            {linkLabel(project.url)}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
            <span className="sr-only">: {project.title} (opens in a new tab)</span>
          </a>
        ) : (
          project.comingSoon && (
            <span className="text-xs font-medium uppercase tracking-wider text-amber-400/80">
              Link coming soon
            </span>
          )
        )}
      </div>
    </article>
  );
}

export function OtherProjectsSection({ projects }: OtherProjectsSectionProps) {
  if (projects.length === 0) return null;

  return (
    <Section className="border-t border-white/[0.06]">
      <Reveal>
        <SectionHeading
          eyebrow="More work"
          title="Additional projects"
          description="Marketplaces, content platforms, dashboards and SaaS products across client and freelance work."
        />
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delayMs={(i % 2) * 70} className="h-full">
            <OtherProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
