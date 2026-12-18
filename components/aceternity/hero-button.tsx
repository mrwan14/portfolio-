import Link from 'next/link';

import { cn } from '@/lib/utils';

const base = cn(
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium',
  'transition-[color,background-color,border-color,box-shadow] duration-200 ease-out',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black'
);

const variants = {
  primary: 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_24px_-8px_rgba(255,255,255,0.25)]',
  secondary:
    'border border-white/10 bg-white/[0.04] text-white hover:border-emerald-400/40 hover:bg-emerald-400/[0.08]',
  ghost: 'text-zinc-300 hover:text-white hover:bg-white/[0.04]',
} as const;

type HeroCtaProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  /** Open in a new tab and hint the browser to download (for files) */
  download?: boolean;
  className?: string;
};

export function HeroCta({
  href,
  children,
  variant = 'secondary',
  download,
  className,
}: HeroCtaProps) {
  const cls = cn(base, variants[variant], className);

  if (href.startsWith('#') || (href.startsWith('/') && !download)) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={cls}
      {...(download ? { download: true, target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
