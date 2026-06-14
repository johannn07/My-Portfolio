// src/components/Navbar.tsx
"use client";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#hero",             label: "Home" },
  { href: "#about",            label: "About" },
  { href: "#projects",         label: "Projects" },
  { href: "#certifications",   label: "Certifications" },
  { href: "#contact",          label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = links.map(l => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(s => observerRef.current!.observe(s));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.getElementById(href.slice(1));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="flex items-center justify-between px-6 py-5 fixed w-full z-50 bg-transparent backdrop-blur-sm">
      <a
        href="#hero"
        onClick={(e) => { e.preventDefault(); handleNav("#hero"); }}
        className="text-(--color-accent) text-5xl font-bold tracking-tight ml-4 md:ml-20"
      >
        Johan
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-8 text-2xl mr-20">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={(e) => { e.preventDefault(); handleNav(href); }}
            className={`transition-all duration-300 text-[20px] ${
              active === href.slice(1)
                ? "text-(--color-accent)"
                : "text-white hover:text-(--color-accent)"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-white text-3xl mr-4 z-60"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(o => !o)}
      >
        <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} />
      </button>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-(--color-bg) flex flex-col items-center justify-center gap-10 z-50 md:hidden">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => { e.preventDefault(); handleNav(href); }}
              className={`text-4xl font-bold transition-colors duration-300 ${
                active === href.slice(1) ? "text-(--color-accent)" : "text-white"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}