import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Johan – Projects",
  description: "All projects by Johan — web and game development work.",
};

export default function ProjectsPage() {
  return (
    <section className="px-6 md:px-24 pt-32 pb-48">
      <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-none mb-10">Projects</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}