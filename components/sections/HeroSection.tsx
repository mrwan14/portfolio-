import { ArrowRight, Download } from 'lucide-react';

import { HeroCta } from '@/components/aceternity/hero-button';
import { HeroSpotlightSection } from '@/components/aceternity/spotlight';
import { AboutCard } from '@/components/sections/AboutCard';
import { CV_PATH, SITE_HERO } from '@/data/site';

export function HeroSection() {
  return (
    <HeroSpotlightSection className="pt-14 md:pt-20 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] pl-2.5 pr-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-emerald-200/90">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {SITE_HERO.eyebrow}
            </p>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold text-white tracking-[-0.035em] leading-[1.02]">
                {SITE_HERO.headline}
              </h1>
              <p className="text-base sm:text-lg font-medium text-zinc-300">
                {SITE_HERO.subtitle}
              </p>
            </div>

            <p className="max-w-2xl text-base md:text-[17px] text-zinc-400 leading-relaxed">
              {SITE_HERO.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <HeroCta href="#projects" variant="primary">
                View projects
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
              </HeroCta>
              <HeroCta href={CV_PATH} variant="secondary" download>
                <Download className="w-4 h-4 shrink-0" aria-hidden />
                Download CV
              </HeroCta>
              <HeroCta href="#contact" variant="ghost">
                Get in touch
              </HeroCta>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AboutCard />
          </div>
        </div>
      </div>
    </HeroSpotlightSection>
  );
}
