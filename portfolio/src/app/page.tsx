import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <hr />
      <section id="projects">
        <ProjectsSection />
      </section>
      <hr />
      <section id="certifications">
        <CertificationsSection />
      </section>
      <hr />
      <section id="contact">
        <ContactSection />
      </section>
    </>
  );
}
