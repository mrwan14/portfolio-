import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects';
import { ProjectDetailContent } from '@/components/sections/ProjectDetailContent';
import Footer from '@/components/sections/Footer';

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Project' };
  }
  const title = `${project.title} | Marwan Abdelwahab`;
  const images = project.image ? [{ url: project.image, width: 1280, height: 800 }] : undefined;
  return {
    title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article',
      title,
      description: project.tagline,
      url: `/projects/${project.slug}`,
      ...(images && { images }),
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description: project.tagline,
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <main id="main" className="bg-black text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <ProjectDetailContent project={project} />
      </div>
      <Footer />
    </main>
  );
}
