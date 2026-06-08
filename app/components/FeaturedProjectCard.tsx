import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { StackBadges } from './StackBadges';

interface FeaturedProjectCardProps {
  project: Project;
  index?: number;
}

/**
 * Large alternating left/right card for featured projects.
 * Even-index cards put text on the left; odd-index cards flip to text on the right.
 */
export function FeaturedProjectCard({ project, index = 0 }: FeaturedProjectCardProps) {
  const reverse = index % 2 === 1;

  return (
    <article
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
        reverse ? 'lg:[&>div:first-child]:order-2' : ''
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline gap-3">
          {project.year && (
            <span className="text-xs uppercase tracking-widest text-green-400 font-mono">
              {project.year}
            </span>
          )}
          {project.role && (
            <span className="text-xs text-gray-500 font-mono">· {project.role}</span>
          )}
        </div>
        <h3 className="font-heading text-2xl md:text-3xl text-green-400">{project.title}</h3>
        <p className="text-gray-300 leading-relaxed">{project.excerpt}</p>
        {project.stack && project.stack.length > 0 && (
          <StackBadges items={project.stack} />
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-mono mt-2 self-start"
        >
          View project
          <span aria-hidden>→</span>
        </Link>
      </div>
      <Link
        href={`/projects/${project.slug}`}
        className="group relative aspect-video rounded-lg overflow-hidden bg-gray-900 border border-gray-800 hover:border-green-500/50 transition-colors"
      >
        {project.images?.[0] ? (
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-600 text-sm">No image</span>
          </div>
        )}
      </Link>
    </article>
  );
}
