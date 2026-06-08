import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { StackBadges } from './StackBadges';

interface HeroProjectCardProps {
  project: Project;
}

/**
 * Full-width hero card for the single most prominent project in a section.
 * Larger than FeaturedProjectCard; gracefully drops the image area when none is set.
 */
export function HeroProjectCard({ project }: HeroProjectCardProps) {
  const hasImage = !!project.images?.[0];

  return (
    <article className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/40 hover:border-green-500/50 transition-colors">
      {hasImage && (
        <Link
          href={`/projects/${project.slug}`}
          className="block group aspect-[21/9] bg-gray-900 overflow-hidden"
        >
          <img
            src={project.images![0]}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            loading="lazy"
          />
        </Link>
      )}
      <div className="p-8 md:p-12 flex flex-col gap-5">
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
        <h3 className="font-heading text-3xl md:text-5xl text-green-400 leading-tight">
          {project.title}
        </h3>
        <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
          {project.excerpt}
        </p>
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
    </article>
  );
}
