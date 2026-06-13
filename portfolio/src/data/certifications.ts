export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;        // e.g. "March 2024"
  featured?: boolean;
  credentialUrl?: string;
  badgeUrl?: string;   // optional image path under /public
  tags?: string[];
}

export const certifications: Certification[] = [
  {
    id: "cert-one",
    title: "Codechum C Programming",
    issuer: "Cebu Institute of Technology – University",
    date: "2024",
    credentialUrl: "https://example.com",
    featured: true,
    tags: ["Web", "Cloud"],
  },
  {
    id: "cert-two",
    title: "Codechum Java Programming",
    issuer: "Cebu Institute of Technology – University",
    date: "2025",
    credentialUrl: "https://example.com",
    featured: true,
    tags: ["Web", "Cloud"],
  },
  {
    id: "cert-three",
    title: "Introduction to HTML",
    issuer: "Sololearn",
    date: "2025",
    credentialUrl: "https://www.sololearn.com/certificates/CC-4EA2DV3J",
    featured: true,
    tags: ["Web", "Cloud"],
  },
  {
    id: "cert-four",
    title: "ASEAN AI Literacy Training",
    issuer: "ASEAN Foundation",
    date: "2025",
    credentialUrl: "https://example.com",
    featured: true,
    tags: ["Web", "Cloud"],
  },
];