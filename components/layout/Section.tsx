import { cn } from '@/lib/utils';

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({ id, children, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('py-20 md:py-28', className)}>
      <div className={cn('max-w-7xl mx-auto px-6', containerClassName)}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 md:mb-14 max-w-2xl', className)}>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400/90 mb-3">
        <span className="h-px w-6 bg-emerald-400/60" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-[2.75rem] font-semibold text-white tracking-[-0.025em] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed mt-4">{description}</p>
      )}
    </div>
  );
}
