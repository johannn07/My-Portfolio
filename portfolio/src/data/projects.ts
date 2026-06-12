export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
  role?: string;
  period?: string;
  liveUrl?: string;
  repoUrl?: string;
  highlights?: string[];
  images?: string[]; // paths under /public
}

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Chroma",
    description:
      "A tactical action-adventure game where you wield color-based magic and hunt chromatic beasts.",
    tags: ["Godot", "GDScript", "GDShader", "Game Development"],
    href: "/projects/project-one",
    featured: true,
    role: "Solo Developer",
    period: "2024",
    repoUrl: "https://github.com/johannn07",
    highlights: [
      "Designed and implemented color-based combat system with 3 distinct ability types",
      "Built custom GDShader effects for chromatic visual feedback",
      "Delivered playable demo in 8-week academic sprint",
    ],
  },
  {
    id: "project-two",
    title: "CookBook",
    description:
      "A digital recipe organizer that lets home cooks store, organize, and share their recipes from any device.",
    tags: ["Java", "Spring Boot", "JavaScript", "React", "Android Studio", "Kotlin"],
    href: "/projects/project-two",
    featured: true,
    role: "Full Stack Developer",
    period: "2024",
    repoUrl: "https://github.com/johannn07",
    highlights: [
      "Built REST API with Spring Boot serving both web and Android clients",
      "Implemented JWT authentication and per-user recipe collections",
      "Developed Android client in Kotlin with offline-first sync",
    ],
  },
  {
    id: "project-three",
    title: "ReelTime",
    description:
      "A platform for browsing movie schedules, booking tickets, and selecting seats in real time.",
    tags: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    href: "/projects/project-three",
    featured: true,
    role: "Backend Developer",
    period: "2023",
    repoUrl: "https://github.com/johannn07",
    highlights: [
      "Designed seat reservation system with real-time conflict prevention",
      "Implemented schedule management dashboard for cinema admins",
      "Integrated payment flow with booking confirmation emails",
    ],
  },
  {
    id: "project-four",
    title: "Studdy",
    description:
      "A peer-to-peer tutoring management platform built to help students connect, learn, and collaborate.",
    tags: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "React"],
    href: "/projects/project-four",
    featured: true,
    role: "Full Stack Developer",
    period: "2024",
    repoUrl: "https://github.com/johannn07",
    highlights: [
      "Built matching algorithm pairing tutors and students by subject and availability",
      "Developed session scheduling and progress tracking features",
      "Designed responsive React UI consumed by 30+ test users",
    ],
  },
];