import Link from "next/link";
import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  preview?: React.ReactNode; 
}

export default function ProjectCard({ project, preview }: ProjectCardProps) {
  const { title, description, tags, href } = project;
  return (
    <article className="border border-[var(--color-accent-dark)] bg-[var(--color-bg-alt)] rounded-lg overflow-hidden hover:border-[var(--color-accent)] transition-colors duration-300 flex flex-col">
      {preview && (
        <div className="h-48 bg-[var(--color-bg)] flex items-center justify-center text-gray-600 text-sm">
          {/* swap with <Image> once you have project screenshots */}
          {preview}
        </div>
      )}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-xl font-bold text-[var(--color-accent)]">{title}</h3>
        <p className="text-base text-gray-300 flex-1">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="text-xs border border-[var(--color-accent-dark)] px-2 py-1 rounded text-[var(--color-accent)]">
              {tag}
            </span>
          ))}
        </div>
        <Link href={href} className="text-sm text-[var(--color-accent)] hover:underline mt-auto">
          View project →
        </Link>
      </div>
    </article>
  );
}