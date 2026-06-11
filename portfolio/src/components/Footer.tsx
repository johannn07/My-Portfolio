import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-green-900 py-10 px-6 md:px-24">
      <div className="flex flex-wrap justify-between gap-8 max-w-6xl mx-auto">
        <div>
          <h3 className="text-5xl md:text-7xl font-bold text-green-800 leading-none">Johan</h3>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col gap-1 text-sm">
          <p className="font-bold mb-1">Navigations</p>
          <Link href="/" className="text-green-700 hover:underline">Home</Link>
          <Link href="/projects" className="text-green-700 hover:underline">Projects</Link>
          <Link href="/about" className="text-green-700 hover:underline">About</Link>
        </nav>
        <address className="not-italic flex flex-col gap-1 text-sm">
          <p className="font-bold mb-1">Contacts</p>
          <span>Cebu City, Philippines</span>
          <a href="mailto:johnanthonysb@gmail.com" className="text-green-700 hover:underline">
            johnanthonysb@gmail.com
          </a>
        </address>
        <div className="flex flex-col gap-3 text-sm">
          <p className="font-bold">Follow me</p>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/there.anth/" aria-label="Instagram" className="border-2 border-green-800 p-2 text-green-800 hover:text-yellow-700 transition-colors duration-500">
              <i className="fa-brands fa-instagram text-xl" />
            </a>
            <a href="https://web.facebook.com/johntiklo6817" aria-label="Facebook" className="border-2 border-green-800 p-2 text-green-800 hover:text-indigo-700 transition-colors duration-500">
              <i className="fa-brands fa-facebook text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}