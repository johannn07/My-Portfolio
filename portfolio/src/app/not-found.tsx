import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center gap-6">
      <span className="text-[clamp(6rem,20vw,14rem)] font-bold leading-none text-(--color-accent) opacity-20 select-none">
        404
      </span>
      <h1 className="text-3xl font-bold -mt-8">Page not found</h1>
      <p className="text-gray-400 max-w-sm">
        This page doesn't exist or was moved.
      </p>
      <a
        href="/#hero"
        className="text-(--color-accent) text-lg hover:underline"
      >
        ← Back to home
      </a>
    </section>
  );
}