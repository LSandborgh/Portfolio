import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, getAllProjectSlugs } from '@/lib/projects';
import { StackBadges } from '@/app/components/StackBadges';

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-8 py-20 max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-12 transition-colors"
        >
          <span aria-hidden>←</span> All projects
        </Link>
        <article>
          <header className="mb-12 pb-10 border-b border-gray-800">
            <div className="flex items-baseline gap-3 mb-4">
              {project.year && (
                <span className="text-xs uppercase tracking-[0.2em] text-green-400 font-mono">
                  {project.year}
                </span>
              )}
              {project.role && (
                <span className="text-xs text-gray-500 font-mono">· {project.role}</span>
              )}
            </div>
            <h1 className="font-heading text-4xl md:text-5xl mb-5 leading-tight text-green-400">
              {project.title}
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">{project.excerpt}</p>
            {project.stack && project.stack.length > 0 && (
              <StackBadges items={project.stack} />
            )}
          </header>

          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />

          {project.images && project.images.length > 0 && (
            <section className="mt-16">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-6 font-medium">
                Gallery
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.images.map((img, i) => (
                  <div
                    key={i}
                    className="rounded-lg overflow-hidden bg-gray-800 border border-gray-800"
                  >
                    <img
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
