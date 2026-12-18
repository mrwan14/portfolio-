import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { hasLiveUrl, type Project } from '@/data/projects';
import { ProjectVisual } from '@/components/projects/ProjectVisual';

type ProjectDetailContentProps = {
  project: Project;
};

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 border-t border-white/[0.06]">
      <h2 className="md:col-span-3 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500 md:pt-1">
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const live = hasLiveUrl(project);
  const hasVisual = Boolean(project.image || project.preview);

  return (
    <article>
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-10 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden />
        Back to projects
      </Link>

      <header className="max-w-3xl mb-10">
        <ul className="flex flex-wrap items-center gap-2 mb-5" aria-label="Tags">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="text-[11px] font-medium uppercase tracking-wider text-emerald-300/80 bg-emerald-400/[0.06] border border-emerald-400/15 rounded-full px-2.5 py-0.5"
            >
              {tag}
            </li>
          ))}
          {project.comingSoon && (
            <li className="text-[11px] font-medium uppercase tracking-wider text-amber-400/90">
              Live link coming soon
            </li>
          )}
        </ul>
        <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-[-0.03em] leading-[1.05]">
          {project.title}
        </h1>
        {project.role && <p className="text-zinc-300 font-medium mt-4">{project.role}</p>}
        <p className="text-lg md:text-xl text-zinc-400 leading-relaxed mt-2">{project.tagline}</p>
        {project.proprietary && (
          <p className="text-sm text-zinc-500 mt-4">Proprietary client project. No public live link.</p>
        )}
        {live && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-7 rounded-xl bg-white text-black px-5 py-3 text-sm font-medium hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {project.url.includes('github.com') ? 'View screenshots' : 'Open live site'}
            <ArrowUpRight className="w-4 h-4" aria-hidden />
          </a>
        )}
      </header>

      {hasVisual && (
        <div className="mb-14 rounded-2xl border border-white/[0.08] bg-zinc-950 p-3 sm:p-4 shadow-[0_40px_100px_-40px_rgba(16,185,129,0.25)]">
          <ProjectVisual project={project} priority interactive={false} sizes="(min-width: 1280px) 1200px, 100vw" />
        </div>
      )}

      <div className="max-w-5xl">
        {project.highlights.length > 0 && (
          <DetailSection title="Highlights">
            <ul className="space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-zinc-300 leading-relaxed">
                  <span className="mt-2.5 h-1 w-1 rounded-full bg-emerald-400 shrink-0" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        <DetailSection title="Problem">
          <p className="text-zinc-400 leading-relaxed">{project.problem}</p>
        </DetailSection>

        <DetailSection title="What I built">
          <p className="text-zinc-400 leading-relaxed">{project.whatIBuilt}</p>
        </DetailSection>

        {project.impact && (
          <DetailSection title="Impact">
            <p className="text-zinc-400 leading-relaxed">{project.impact}</p>
          </DetailSection>
        )}

        <DetailSection title="Key features">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {project.keyFeatures.map((f) => (
              <li key={f} className="flex gap-3 text-zinc-400 leading-relaxed">
                <span className="mt-2.5 h-1 w-1 rounded-full bg-zinc-500 shrink-0" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection title="Tech stack">
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <li
                key={t}
                className="text-sm text-zinc-300 bg-white/[0.04] border border-white/[0.07] rounded-lg px-2.5 py-1"
              >
                {t}
              </li>
            ))}
          </ul>
        </DetailSection>

        {project.challenges.length > 0 && (
          <DetailSection title="Challenges & solutions">
            <ul className="space-y-4">
              {project.challenges.map((c) => (
                <li
                  key={c.challenge}
                  className="rounded-xl border border-white/[0.08] bg-zinc-950 p-5 md:p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                    Challenge
                  </p>
                  <p className="text-zinc-200 leading-relaxed">{c.challenge}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400/80 mt-4 mb-1.5">
                    Solution
                  </p>
                  <p className="text-zinc-400 leading-relaxed">{c.solution}</p>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}
      </div>
    </article>
  );
}
