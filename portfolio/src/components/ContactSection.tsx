export default function ContactSection() {
  return (
    <section className="px-6 md:px-24 py-20 max-w-3xl">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] mb-4 font-bold text-(--color-accent)">
        Contact
      </h2>
      <p className="text-gray-300 text-lg mb-8">
        Open to opportunities, collaborations, or just a chat. Drop me a line.
      </p>

      <a
        href="mailto:johnanthonysb@gmail.com"
        className="inline-block border border-(--color-accent) text-(--color-accent) px-8 py-3 text-lg rounded hover:bg-(--color-accent) hover:text-black transition-colors duration-300 mb-12"
      >
        johnanthonysb@gmail.com
      </a>
    </section>
  );
}