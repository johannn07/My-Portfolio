import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative h-70 text-(--color-accent-dark)" style={{clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"}}>
      <div className="fixed bottom-0 w-full h-70 flex flex-wrap bg-white justify-evenly gap-8 p-12 md:px-24">
        <div>
          <h3 className="text-[clamp(4rem,12vw,8rem)] md:text-10xl font-bold text-(--color-accent-dark) leading-none">Johan</h3>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col gap-1 text-sm">
          <Link href="/" className="text-(--color-accent-dark) text-lg hover:underline">Home</Link>
          <Link href="/projects" className="text-(--color-accent-dark) text-lg hover:underline">Projects</Link>
          <Link href="/certifications" className="text-(--color-accent-dark) text-lg hover:underline">Certifications</Link>
          <Link href="/about" className="text-(--color-accent-dark) text-lg hover:underline">About</Link>
        </nav>
        <div className="flex flex-col gap-6 md:gap-12">
          <address className="not-italic flex flex-col gap-1 text-sm">
            <span className="text-lg">Cebu City, Philippines</span>
            <a href="mailto:johnanthonysb@gmail.com" className="text-green-700 text-lg hover:underline">
              johnanthonysb@gmail.com
            </a>
          </address>
          <div className="flex flex-col gap-3 text-sm justify-end">
            <div className="flex gap-3">
              <a href="https://www.instagram.com/iz_johannn/" aria-label="Instagram" className="border-0 border-green-800 p-2 text-green-800 hover:text-yellow-700 transition-colors duration-500">
                <i className="fa-brands fa-instagram text-xl" />
              </a>
              <a href="https://www.facebook.com/johntiklo6817" aria-label="Facebook" className="border-0 border-green-800 p-2 text-green-800 hover:text-indigo-700 transition-colors duration-500">
                <i className="fa-brands fa-facebook text-xl" />
              </a>
              <a href="https://github.com/johannn07" aria-label="GitHub" className="border-0 border-green-800 p-2 text-green-800 hover:text-gray-700 transition-colors duration-500">
                <i className="fa-brands fa-github text-xl" />
              </a>
              <a href="https://www.linkedin.com/in/john-anthony-besa%C3%B1ez-9787133b0" aria-label="LinkedIn" className="border-0 border-green-800 p-2 text-green-800 hover:text-blue-800 transition-colors duration-500">
                <i className="fa-brands fa-linkedin text-xl" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}