"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
]

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
    <header className="flex items-center justify-between px-6 py-5 fixed w-full z-50">
      <Link href="/" className="text-(--color-accent) text-2xl font-bold tracking-tight">
        Johan
      </Link>

      {/* Ham button */}
      <button
        type="button"
        className="ham-nav relative z-50 p-3 rounded-full bg-(--color-bg) transition-colors duration-500 hover:bg-(--color-accent)"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open ? "true" : "false"}
      >
        <div className="ham-menu w-7 h-7 relative">
          <span className={`ham-bar top-bar ${open ? "open-top" : ""}`} />
          <span className={`ham-bar mid-bar ${open ? "open-mid" : ""}`} />
          <span className={`ham-bar bot-bar ${open ? "open-bot" : ""}`} />
        </div>
      </button>

      {/* Off-screen menu */}
      <nav
        className={`fixed top-0 right-0 h-screen w-full max-w-sm bg-(--color-bg-alt) flex flex-col items-center justify-center gap-8 text-3xl transition-all duration-700 ease-in-out z-40
          ${open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"}`}
        aria-hidden={!open ? "true" : "false"}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="transition-all duration-300 hover:text-(--color-accent) hover:font-['Courier_New'] hover:-translate-x-4"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}