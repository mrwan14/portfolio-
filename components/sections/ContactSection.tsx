import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { CV_PATH, SITE_CONTACT } from '@/data/site';

const MAILTO = `mailto:${SITE_CONTACT.email}`;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950';

const CHANNELS = [
  { label: 'Email', value: SITE_CONTACT.email, href: MAILTO, icon: Mail, external: false },
  { label: 'Phone', value: SITE_CONTACT.phone, href: SITE_CONTACT.phoneHref, icon: Phone, external: false },
  { label: 'GitHub', value: 'github.com/mrwan14', href: SITE_CONTACT.github, icon: Github, external: true },
  {
    label: 'LinkedIn',
    value: 'in/marwanabdelwahab',
    href: SITE_CONTACT.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export function ContactSection() {
  return (
    <Section id="contact" className="border-t border-white/[0.06] pb-24 md:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950 p-8 sm:p-10 md:p-14">
          <div
            className="pointer-events-none absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-emerald-500/[0.12] blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"
            aria-hidden
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400/90">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to new roles
              </p>
              <h2 className="text-3xl md:text-[2.75rem] font-semibold text-white tracking-[-0.025em] leading-tight">
                Let&apos;s build something great
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-lg">
                Based in Cairo and open to opportunities in Riyadh, Dubai and remote. Tell me what
                you&apos;re building and where I can help.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={MAILTO}
                  className={`inline-flex items-center gap-2 rounded-xl bg-white text-black px-5 py-3 text-sm font-medium hover:bg-zinc-200 transition-colors ${focusRing}`}
                >
                  Send a message
                  <ArrowUpRight className="w-4 h-4" aria-hidden />
                </a>
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className={`inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:border-emerald-400/40 hover:bg-emerald-400/[0.08] transition-colors ${focusRing}`}
                >
                  <Download className="w-4 h-4" aria-hidden />
                  Download CV
                </a>
              </div>
            </div>

            <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-zinc-900/40 px-4 py-4 transition-colors hover:border-emerald-400/30 hover:bg-zinc-900/80 ${focusRing}`}
                  >
                    <span className="grid place-items-center w-10 h-10 shrink-0 rounded-lg bg-white/[0.04] border border-white/[0.06] text-zinc-400 group-hover:text-emerald-300 transition-colors">
                      <Icon className="w-4 h-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-zinc-500">{label}</span>
                      <span className="block text-sm text-zinc-200 truncate group-hover:text-white transition-colors">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
