import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { StackBadges } from './StackBadges';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col bg-gray-800/50 rounded-lg overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all"
    >
      <div className="aspect-video bg-gray-800 overflow-hidden">
        {project.images?.[0] ? (
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-600 text-sm">No image</span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-heading text-lg text-green-400 group-hover:text-green-300 transition-colors">
            {project.title}
          </h3>
          {project.year && (
            <span className="text-xs text-gray-500 font-mono shrink-0">{project.year}</span>
          )}
        </div>
        <p className="text-gray-400 text-sm leading-relaxed flex-1">{project.excerpt}</p>
        {project.stack && project.stack.length > 0 && (
          <div className="pt-1">
            <StackBadges items={project.stack} />
          </div>
        )}
      </div>
    </Link>
  );
}
