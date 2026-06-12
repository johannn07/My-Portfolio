"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-6 py-5 fixed w-full z-50 bg-(--color-bg) bg-opacity-80 backdrop-blur-sm">
      <Link
        href="/"
        className="text-(--color-accent) text-5xl font-bold tracking-tight ml-20"
      >
        Johan
      </Link>

      <nav className="flex left-0 items-center gap-8 text-2xl mr-20">
        {links.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`transition-all duration-300 ${
                isActive
                  ? "text-(--color-accent)"
                  : "text-white hover:text-(--color-accent)"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}