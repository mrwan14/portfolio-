'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hasLiveUrl, type Project } from '@/data/projects';
import { ProjectVisual } from '@/components/projects/ProjectVisual';

type FeaturedProjectCardProps = {
  project: Project;
  /** Flagship: horizontal layout spanning the full row on desktop */
  flagship?: boolean;
};

export function FeaturedProjectCard({ project, flagship = false }: FeaturedProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const live = hasLiveUrl(project);
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        'group relative h-full rounded-2xl border border-white/[0.08] bg-zinc-950 p-4 sm:p-5',
        'transition-[border-color,box-shadow] duration-300',
        'hover:border-emerald-400/25 hover:shadow-[0_24px_60px_-24px_rgba(16,185,129,0.28)]',
        flagship ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-center' : 'flex flex-col'
      )}
    >
      <Link
        href={caseStudyHref}
        tabIndex={-1}
        aria-hidden
        className={cn('block', flagship && 'lg:col-span-7')}
      >
        <ProjectVisual
          project={project}
          priority={flagship}
          sizes={flagship ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 768px) 600px, 100vw'}
        />
      </Link>

      <div
        className={cn(
          'flex flex-col flex-1',
          flagship ? 'lg:col-span-5 lg:pr-3 pt-1' : 'pt-5 px-1'
        )}
      >
        {flagship && (
          <span className="self-start mb-3 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Flagship
          </span>
        )}
        <h3
          className={cn(
            'font-semibold text-white tracking-tight',
            flagship ? 'text-2xl md:text-3xl' : 'text-xl'
          )}
        >
          {project.title}
        </h3>
        {project.role && <p className="text-sm font-medium text-zinc-300 mt-1">{project.role}</p>}
        {project.tagline !== project.role && (
          <p className="text-sm text-zinc-400 mt-1">{project.tagline}</p>
        )}

        <ul className="mt-4 space-y-2">
          {project.highlights.map((line) => (
            <li key={line} className="flex gap-2.5 text-sm text-zinc-400 leading-relaxed">
              <span className="mt-2 h-1 w-1 rounded-full bg-emerald-400/70 shrink-0" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.techStack.map((item) => (
            <li
              key={item}
              className="text-xs text-zinc-300 bg-white/[0.04] border border-white/[0.06] rounded-md px-2 py-0.5"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white text-black px-3.5 py-2 text-sm font-medium hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            Case study
            <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            <span className="sr-only">: {project.title}</span>
          </Link>
          {live && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-sm font-medium text-zinc-200 hover:text-white hover:border-emerald-400/40 hover:bg-emerald-400/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Live site
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
