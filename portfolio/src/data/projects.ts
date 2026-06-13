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
  videos?: string[]; // paths under /public
}

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Chroma",
    description:
      "A tactical action-adventure game where you wield color-based magic and hunt chromatic beasts. Chroma is built using Godot Engine during Global Game Jam 2026 - Cebu Edition. The gamejam was a 48-hour event where teams had to create a game based on the theme 'Color'. The game was hailed as the 'Champion' and also won 'People's Choice' and 'Best Visuals' awards.",
    tags: ["Godot", "GDScript", "GDShader", "Game Development"],
    href: "/projects/project-one",
    featured: true,
    role: "Backend Developer",
    period: "January 30, 2026 - February 1, 2026",
    liveUrl: "https://xienshane.itch.io/chroma",
    repoUrl: "https://github.com/johannn07/Chroma",
    highlights: [
      "Implemented core gameplay mechanics including player movement, combat, and enemy AI.",
      "Connected game levels for seamless exploration and progression.",
      "Implemented game logic and state management including player stats.",
    ],
    images: [
      "/projects/chroma-1.png",
      "/projects/chroma-2.png",
      "/projects/chroma-3.png",
      "/projects/chroma-4.png",
      "/projects/chroma-5.png",
      "/projects/chroma-6.png",
    ],
    videos: [
      "/projects/chroma-trailer.mp4",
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
    period: "February 2026 - May 2026",
    repoUrl: "https://github.com/johannn07/IT342_G5_Besanez_CookBook",
    highlights: [
      "Basically built the entire app from scratch, including backend API, React web frontend, and Android mobile app.",
      "Designed and implemented RESTful API with Spring Boot for recipe management and user authentication.",
      "Built responsive React UI for web users to easily manage their recipes and collections.",
      "Developed Android app with Kotlin, allowing users to access their recipes on the go.",
    ],
    images: [
      "/projects/cookbook-1.png",
      "/projects/cookbook-2.png",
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
    period: "October 2025 - December 2025",
    repoUrl: "https://github.com/johannn07/ReelTime",
    highlights: [
      "Implemented authentication, rbac, and user management features using Django's built-in auth system.",
      "Implemented backend logic for movie listings, showtimes, and ticket bookings.",
      "Implemented seat selection and booking confirmation features with JavaScript for real-time interactivity.",
      "implemented admin dashboard for managing movies, theaters, and showtimes.",
      "Designed database schema to manage movies, theaters, showtimes, and bookings.",
      
    ],
    images: [
      "/projects/reeltime-1.png",
      "/projects/reeltime-2.png",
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
    role: "Backend Developer",
    period: "October 2025 - December 2025",
    repoUrl: "https://github.com/johannn07/studdy-system",
    highlights: [
      "Implemented user authentication and role-based access control using Spring Security.",
      "Designed and implemented RESTful API for managing tutoring sessions, user profiles, and messaging.",
      "Implemented real-time chat feature using WebSockets for seamless communication between tutors and students.",
      "Designed database schema to manage users, tutoring sessions, messages, and reviews.",
    ],
    images: [
      "/projects/studdy-1.png",
      "/projects/studdy-2.png",
    ],
  },
];