import CertificationsTeaser from "@/components/CertificationsTeaser";
import Hero from "@/components/Hero";
import ProjectsTeaser from "@/components/ProjectsTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <hr />
      <ProjectsTeaser />
      <hr />
      <CertificationsTeaser />
      <hr />
    </>
  );
}
