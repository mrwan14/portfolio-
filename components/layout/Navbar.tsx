'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { CV_PATH, NAV_LINKS, SITE_PROFILE } from '@/data/site';
import { cn } from '@/lib/utils';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black';

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-black/75 backdrop-blur-md supports-[backdrop-filter]:bg-black/60">
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6"
      >
        <Link
          href="/"
          className={cn('group flex items-center gap-2.5 rounded-lg', focusRing)}
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-black text-[13px] font-semibold tracking-tight shadow-[0_0_20px_-4px_rgba(52,211,153,0.6)]"
          >
            MA
          </span>
          <span className="text-sm font-semibold text-white tracking-tight">
            {SITE_PROFILE.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors',
                focusRing
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            download
            className={cn(
              'hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-white',
              'hover:border-emerald-400/40 hover:bg-emerald-400/[0.08] transition-colors',
              focusRing
            )}
          >
            <Download className="w-4 h-4" aria-hidden />
            Download CV
          </a>
          <button
            type="button"
            className={cn(
              'md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors',
              focusRing
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="md:hidden border-t border-white/[0.06] bg-black/95">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'px-3 py-3 rounded-lg text-base text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-colors',
                  focusRing
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={() => setOpen(false)}
              className={cn(
                'mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-zinc-200 transition-colors',
                focusRing
              )}
            >
              <Download className="w-4 h-4" aria-hidden />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
