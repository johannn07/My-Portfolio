import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative h-130 text-(--color-accent-dark)" style={{clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"}}>
      <div className="fixed bottom-0 w-full h-130 flex flex-col flex-wrap bg-white justify-center text-center gap-8 p-12 md:px-24">
        <div className="flex flex-col gap-6 items-center">
          <h3 className="text-[clamp(4rem,12vw,8rem)] w-1/2 md:text-10xl font-bold text-(--color-accent-dark) leading-none">Johan</h3>
          <p className="text-(--color-accent-dark) w-1/2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure voluptates voluptatum provident! Iste magnam odit ipsum atque nihil. Laboriosam ducimus tempore quam neque deleniti quo ut, corrupti quas exercitationem doloribus!</p>
        </div>
        <div className="flex justify-center">
          <nav aria-label="Footer navigation" className="flex gap-16 text-sm">
            <Link href="#hero" className="text-(--color-accent-dark) text-lg hover:underline">Home</Link>
            <Link href="#projects" className="text-(--color-accent-dark) text-lg hover:underline">Projects</Link>
            <Link href="#certifications" className="text-(--color-accent-dark) text-lg hover:underline">Certifications</Link>
            <Link href="#contact" className="text-(--color-accent-dark) text-lg hover:underline">Contact</Link>
          </nav>
        </div>
        <div className="flex gap-6 justify-center">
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
    </footer>
  );
}