import { certifications } from "@/data/certifications";
import Link from "next/link";

export const metadata = {
  title: "Johan – Certifications",
  description: "Professional certifications earned by Johan.",
};

export default function CertificationsPage() {
  return (
    <section className="px-6 md:px-24 pt-32 pb-48 max-w-5xl mx-auto">
      <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-none mb-10">
        Certifications
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <article
            key={cert.id}
            className="border border-(--color-accent-dark) bg-(--color-bg-alt) rounded-lg p-5 flex flex-col gap-3 hover:border-(--color-accent) transition-colors duration-300"
          >
            <h2 className="text-xl font-bold text-(--color-accent)">{cert.title}</h2>
            <p className="text-gray-400 text-sm">
              {cert.issuer} · {cert.date}
            </p>

            {cert.tags && (
              <div className="flex flex-wrap gap-2">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border border-(--color-accent-dark) px-2 py-1 rounded text-(--color-accent)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-(--color-accent) hover:underline mt-auto"
              >
                View credential →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}