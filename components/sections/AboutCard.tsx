import Image from 'next/image';
import { Github, Globe2, Layers, Linkedin, Mail, MapPin } from 'lucide-react';
import profile from '../../public/formal.png';
import { SITE_CONTACT, SITE_PROFILE } from '@/data/site';

const QUICK_LINKS = [
  { label: 'GitHub', href: SITE_CONTACT.github, icon: Github, external: true },
  { label: 'LinkedIn', href: SITE_CONTACT.linkedin, icon: Linkedin, external: true },
  { label: 'Email', href: `mailto:${SITE_CONTACT.email}`, icon: Mail, external: false },
];

export function AboutCard() {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-zinc-950/80 backdrop-blur-sm shadow-[0_30px_80px_-30px_rgba(16,185,129,0.25)] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"
        aria-hidden
      />

      <div className="p-6 sm:p-7 flex items-center gap-5">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl overflow-hidden bg-zinc-800 ring-1 ring-white/10 ring-offset-2 ring-offset-zinc-950">
          <Image
            src={profile}
            alt="Portrait of Marwan Abdelwahab"
            fill
            sizes="96px"
            className="object-cover"
            priority
          />
        </div>
        <div className="min-w-0">
          <p className="text-lg sm:text-xl font-semibold text-white tracking-tight">
            {SITE_PROFILE.name}
          </p>
          <p className="text-sm font-medium text-emerald-300/90 mt-0.5">{SITE_PROFILE.title}</p>
          <p className="text-sm text-zinc-400 mt-0.5">{SITE_PROFILE.subtitle}</p>
        </div>
      </div>

      <dl className="border-t border-white/[0.06] divide-y divide-white/[0.06] bg-zinc-900/30">
        <div className="px-6 sm:px-7 py-4 flex gap-3.5">
          <MapPin className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0" aria-hidden />
          <div className="min-w-0">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-medium">
              Location
            </dt>
            <dd className="text-sm text-zinc-200 mt-1">{SITE_PROFILE.location}</dd>
            <dd className="text-sm text-zinc-400 flex items-center gap-1.5 mt-0.5">
              <Globe2 className="w-3.5 h-3.5 text-emerald-400/80" aria-hidden />
              {SITE_PROFILE.openTo}
            </dd>
          </div>
        </div>
        <div className="px-6 sm:px-7 py-4 flex gap-3.5">
          <Layers className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0" aria-hidden />
          <div className="min-w-0">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-medium">
              Focus
            </dt>
            <dd className="text-sm text-zinc-200 mt-1">{SITE_PROFILE.focus}</dd>
          </div>
        </div>
      </dl>

      <div className="border-t border-white/[0.06] grid grid-cols-3 divide-x divide-white/[0.06]">
        {QUICK_LINKS.map(({ label, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center justify-center gap-2 py-3.5 text-sm text-zinc-400 hover:text-white hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:bg-white/[0.05] focus-visible:text-white"
          >
            <Icon
              className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors"
              aria-hidden
            />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default AboutCard;
