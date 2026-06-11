export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description: "Short description of what it does and what problem it solves.",
    tags: ["React", "Node.js"],
    href: "/projects/project-one",
    featured: true,
  },
];