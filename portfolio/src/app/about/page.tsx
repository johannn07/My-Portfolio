export const metadata = {
  title: "Johan – About",
  description: "Learn more about Johan, IT student, aspiring full stack and game developer.",
};

export default function AboutPage() {
  return (
    <section className="px-6 md:px-24 pt-32 pb-48 max-w-4xl mx-auto">
      <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-none mb-6">About Me</h1>
      <h2 className="text-[clamp(1.2rem,3vw,2.5rem)] mb-2">
        Your AVERAGE{" "}
        <span className="text-[var(--color-accent)]">Chess Player</span>,{" "}
        <span className="text-[var(--color-accent)]">Artist</span>,{" "}
        <span className="text-[var(--color-accent)]">Person</span>
      </h2>
      <p className="text-lg text-gray-400 mb-2">DOST Scholar · CIT-U Junior</p>
      <p className="text-[clamp(1rem,1.8vw,1.4rem)] mt-6 mb-4">
        Hi, I'm <span className="text-[var(--color-accent)]">Joh</span>n <span className="text-[var(--color-accent)]">An</span>thony —
        an aspiring full stack developer with a touch of game development.
      </p>
      <p className="text-[clamp(1rem,1.8vw,1.4rem)] mb-4">
        Born in Cebu, Philippines. I got into programming after shifting from Architecture to
        Information Technology — games were always my thing, and understanding the logic behind them
        pulled me in. Before I knew it, I loved it. <span>❤️</span>
      </p>
      <p className="text-[clamp(1rem,1.8vw,1.4rem)]">
        …just kidding, I smashed my keyboard countless times like any normal programmer. 😂
      </p>
    </section>
  );
}