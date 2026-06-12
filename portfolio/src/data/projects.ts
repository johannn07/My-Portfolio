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
    title: "Chroma",
    description: "A tactical action-adventure game where you wield color-based magic and hunt chromatic beasts.",
    tags: ["Godot", "GDScript", "GDShader", "Game Development"],
    href: "/projects/project-one",
    featured: true,
  },
  {
    id: "project-two",
    title: "CookBook",
    description: "CookBook is a digital recipe organizer that lets home cooks store, organize, and share their recipes from any device. ",
    tags: ["Java", "Spring Boot", "JavaScript", "React", "Android Studio", "Kotlin"],
    href: "/projects/project-two",
    featured: true,
  },
  {
    id: "project-three",
    title: "ReelTime",
    description: "ReelTime is a platform that provides users with a seamless experience to browse movie schedules, book tickets, and select seats in real time.",
    tags: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    href: "/projects/project-three",
    featured: true,
  },
  {
    id: "project-four",
    title: "Studdy",
    description: "Studdy is a peer-to-peer tutoring management platform built to help students connect, learn, and collaborate.",
    tags: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "React"],
    href: "/projects/project-four",
    featured: true,
  },
];