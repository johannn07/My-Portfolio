import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function ProjectsSection() {
  const featured = projects.filter(p => p.featured);

  return (
    <section className="px-6 md:px-24 py-20">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] mb-10 font-bold text-(--color-accent) text-center">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
        {featured.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
      <div className="mt-10">
        <Link href="/projects" className="text-(--color-accent) text-xl group">
          See all projects{" "}
          <i className="fas fa-arrow-right transition-transform duration-700 group-hover:translate-x-5 inline-block" />
        </Link>
      </div>
    </section>
  );
}