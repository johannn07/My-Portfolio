import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function ProjectsSection() {
  const featured = projects.filter(p => p.featured);

  return (
    <section className="px-6 md:px-24 py-20">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] mb-10 font-bold text-(--color-accent) text-center">Projects</h2>
      <div className="flex flex-col gap-4 max-w-5xl mx-auto">
        {featured.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}