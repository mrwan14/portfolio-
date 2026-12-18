import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { Project } from '@/data/projects';
import { PeakSalariesPreview } from '@/components/projects/PeakSalariesPreview';

type ProjectVisualProps = {
  project: Project;
  /** Responsive `sizes` hint for the screenshot */
  sizes?: string;
  priority?: boolean;
  /** Enable the hover zoom (needs a `group` ancestor) */
  interactive?: boolean;
  className?: string;
};

function displayHost(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** 16:10 browser-framed preview: real screenshot or a bespoke rendered UI. */
export function ProjectVisual({
  project,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority,
  interactive = true,
  className,
}: ProjectVisualProps) {
  const zoom = interactive
    ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
    : '';

  return (
    <div
      className={cn(
        'rounded-xl border border-white/[0.08] bg-zinc-900/60 overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]',
        className
      )}
    >
      <div className="flex items-center gap-3 px-3.5 h-8 border-b border-white/[0.06] bg-zinc-900/80">
        <div className="flex gap-1.5" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
        </div>
        <span className="flex-1 truncate text-center text-[11px] text-zinc-500 font-medium pr-10">
          {displayHost(project.url)}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes={sizes}
            priority={priority}
            className={cn('object-cover object-top', zoom)}
          />
        ) : project.preview === 'peak-salaries' ? (
          <div className={cn('absolute inset-0', zoom)}>
            <PeakSalariesPreview />
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12),transparent_70%)]">
            <span className="text-2xl font-semibold text-zinc-600">{project.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}
