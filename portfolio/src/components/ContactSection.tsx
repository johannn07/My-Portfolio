export default function ContactSection() {
  return (
    <section className="px-6 md:px-24 py-20">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] mb-10 font-bold text-(--color-accent) text-center">
        Contact
      </h2>
      <p className="text-gray-300 text-lg mb-8 text-center max-w-2xl mx-auto">
        Open to opportunities, collaborations, or just a chat. Drop me a line.
      </p>
      <div className="flex justify-center">
      <a
        href="mailto:johnanthonysb@gmail.com"
        className="inline-block border border-(--color-accent) text-(--color-accent) px-8 py-3 text-lg rounded hover:bg-(--color-accent) hover:text-black transition-colors duration-300 mb-12"
      >
        johnanthonysb@gmail.com
      </a>
      </div>
    </section>
  );
}