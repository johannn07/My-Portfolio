import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `Johan – ${project.title}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const { title, description, tags, role, period, liveUrl, repoUrl, highlights, images, videos } = project;

  return (
    <section className="px-6 md:px-24 pt-32 pb-48 max-w-screen mx-auto">

      {/* Back */}
      <Link
        href="/"
        className="text-(--color-accent) text-sm mb-10 inline-block hover:underline"
      >
        ← Back to Projects
      </Link>

      {/* Header */}
      <h1 className="text-[clamp(2.5rem,7vw,5rem)] leading-none mb-4">
        {title}
      </h1>

      {/* Meta row */}
      {(role || period) && (
        <p className="text-gray-400 text-sm mb-6">
          {role && <span>{role}</span>}
          {role && period && <span className="mx-2">·</span>}
          {period && <span>{period}</span>}
        </p>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs border border-(--color-accent-dark) px-2 py-1 rounded text-(--color-accent)"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-[clamp(1rem,1.8vw,1.3rem)] text-gray-300 mb-10">
        {description}
      </p>

      {(images?.length || videos?.length) && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {videos?.map((src, i) => (
            <div key={`v${i}`} className="relative aspect-video rounded-lg overflow-hidden border border-(--color-accent-dark)">
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {images?.map((src, i) => (
            <div key={`i${i}`} className="relative aspect-video rounded-lg overflow-hidden border border-(--color-accent-dark)">
              <Image src={src} alt={`${title} screenshot ${i + 1}`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Highlights */}
      {highlights && highlights.length > 0 && (
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-(--color-accent) mb-4">
            My Contributions
          </h2>
          <ul className="flex flex-col gap-3">
            {highlights.map((point, i) => (
              <li key={i} className="flex gap-3 text-gray-300 text-[clamp(0.9rem,1.5vw,1.1rem)]">
                <span className="text-(--color-accent) mt-1 shrink-0">▹</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Links */}
      {(liveUrl || repoUrl) && (
        <div className="flex gap-6 flex-wrap">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-accent) text-base hover:underline"
            >
              <i className="fas fa-external-link-alt mr-2" />
              Live demo
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-accent) text-base hover:underline"
            >
              <i className="fa-brands fa-github mr-2" />
              Source code
            </a>
          )}
        </div>
      )}
    </section>
  );
}