// src/components/AboutSection.tsx
"use client";

import { useEffect, useRef, useState } from "react";

const skills = [
  {
    category: "Backend",
    items: ["Spring Boot", "Django", "REST APIs"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    category: "Mobile",
    items: ["Kotlin", "Android Studio"],
  },
  {
    category: "Game Dev",
    items: ["Godot Engine"],
  },
  {
    category: "Tools & Infra",
    items: ["Git", "GitHub", "PostgreSQL", "MySQL"],
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      aria-label="About Johan"
      className="px-6 md:px-24 py-24 max-w-5xl mx-auto"
    >
      {/* Section label */}
      <p className="text-sm font-mono tracking-widest text-(--color-accent) uppercase mb-2">
        About
      </p>

      <h2
        className={`text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-10 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        Building things that{" "}
        <span className="text-(--color-accent)">actually ship.</span>
      </h2>

      {/* Bio */}
      <div
        className={`grid md:grid-cols-2 gap-12 mb-16 transition-all duration-700 delay-100 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="space-y-4 text-gray-300 text-[1.05rem] leading-relaxed">
          <p>
            I&apos;m a 3rd-year IT student at CIT-U, Cebu, focused on full-stack
            web development and game programming. I picked up coding in college
            and haven&apos;t stopped since — I&apos;ve shipped backends in Spring Boot
            and Django, mobile apps in Kotlin, and games in Godot within the
            same semester.
          </p>
          <p>
            I work best owning a feature end-to-end: schema → API → UI. I care
            about code that&apos;s readable, tested, and maintainable by someone
            other than me.
          </p>
          <p>
            Open to internship and entry-level roles in backend or full-stack
            development. Based in Cebu; remote-friendly.
          </p>
        </div>

        {/* Quick facts */}
        <dl className="space-y-4">
          {[
            { label: "Degree", value: "BS Information Technology, CIT-U" },
            { label: "Expected grad", value: "2027" },
            { label: "Location", value: "Cebu City, Philippines" },
            { label: "Status", value: "Open to internship / entry-level" },
            { label: "Languages", value: "English, Filipino (Cebuano)" },
          ].map(({ label, value }) => (
            <div key={label} className="flex gap-4 items-start border-b border-white/10 pb-3">
              <dt className="text-xs font-mono tracking-wider text-(--color-accent) uppercase w-32 shrink-0 pt-0.5">
                {label}
              </dt>
              <dd className="text-gray-200 text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Skills grid */}
      <div
        className={`transition-all duration-700 delay-200 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <p className="text-sm font-mono tracking-widest text-(--color-accent) uppercase mb-6">
          Skills
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map(({ category, items }) => (
            <div key={category}>
              <h3 className="text-xs font-mono tracking-widest text-gray-500 uppercase mb-3">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 border border-white/15 rounded-full text-gray-200
                               hover:border-(--color-accent) hover:text-(--color-accent)
                               transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}