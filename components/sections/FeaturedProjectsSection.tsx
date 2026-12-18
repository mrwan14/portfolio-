import { Section, SectionHeading } from '@/components/layout/Section';
import { Reveal } from '@/components/layout/Reveal';
import { FeaturedProjectCard } from '@/components/sections/FeaturedProjectCard';
import type { Project } from '@/data/projects';

type FeaturedProjectsSectionProps = {
  projects: Project[];
};

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  if (projects.length === 0) return null;
  const [flagship, ...rest] = projects;

  return (
    <Section id="projects" className="border-t border-white/[0.06] bg-zinc-950/40">
      <Reveal>
        <SectionHeading
          eyebrow="Selected work"
          title="Featured projects"
          description="Production products I have built end to end: multi-tenant SaaS, restaurant operations, payroll, public-sector portals and e-commerce."
        />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Reveal className="md:col-span-2">
          <FeaturedProjectCard project={flagship} flagship />
        </Reveal>
        {rest.map((project, i) => (
          <Reveal key={project.slug} delayMs={(i % 2) * 90} className="h-full">
            <FeaturedProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
