import { certifications } from "@/data/certifications";
import Link from "next/link";

export default function CertificationsSection() {
  const preview = certifications.slice(0, 3);

  return (
    <section className="px-6 md:px-24 py-20">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] mb-10 font-bold text-(--color-accent) text-center">
        Certifications
      </h2>

      <div className="flex flex-col gap-4 max-w-3xl mx-auto">
        {preview.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-(--color-accent-dark) bg-(--color-bg-alt) rounded-lg px-5 py-4 hover:border-(--color-accent) transition-colors duration-300"
          >
            <div className="flex flex-col gap-1">
              <span className="text-base font-semibold text-(--color-accent)">
                {cert.title}
              </span>
              <span className="text-sm text-gray-400">
                {cert.issuer} · {cert.date}
              </span>
            </div>

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-(--color-accent) hover:underline whitespace-nowrap"
              >
                View →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 max-w-3xl mx-auto">
        <Link href="/certifications" className="text-(--color-accent) text-xl group">
          See all certifications{" "}
          <i className="fas fa-arrow-right transition-transform duration-700 group-hover:translate-x-5 inline-block" />
        </Link>
      </div>
    </section>
  );
}