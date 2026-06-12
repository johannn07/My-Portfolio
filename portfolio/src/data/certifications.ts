export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;        // e.g. "March 2024"
  credentialUrl?: string;
  badgeUrl?: string;   // optional image path under /public
  tags?: string[];
}

export const certifications: Certification[] = [
  {
    id: "cert-one",
    title: "Placeholder Certificate Title",
    issuer: "Issuing Organization",
    date: "2024",
    credentialUrl: "https://example.com",
    tags: ["Web", "Cloud"],
  },
];