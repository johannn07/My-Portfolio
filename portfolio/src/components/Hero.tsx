import Image from "next/image";
import Link from "next/link";
import ScrollText from "./ScrollText";

export default function Hero() {
  return (
    <section className="flex flex-wrap items-center justify-center gap-4 px-6 md:px-24 pt-32 pb-24 min-h-screen">
      <div className="flex-1 basis-[280px] max-w-[500px] flex justify-center">
        <Image
          src="/me.jpg"
          alt="Johan — portfolio photo"
          width={500}
          height={500}
          priority          // above-fold; skip lazy for hero image
          className="w-full h-auto"
        />
      </div>
      <div className="flex-[2] basis-[320px] max-w-[700px] text-justify">
        <h1 className="text-[clamp(2rem,6vw,4rem)] leading-tight mb-4">
          <span className="text-[var(--color-accent)]">Johan</span> is an aspiring{" "}
          <ScrollText items={["Front-end", "Back-end", "Game"]} /> Developer
        </h1>
        <p className="text-[clamp(1rem,2vw,1.4rem)] mb-6">
          IT student at CIT-U. Born and raised in Cebu City, Philippines.
          My first experience with programming was in college — I didn't expect to fall in love with it.
          Now I'm expanding my horizon by trying different things.
        </p>
        <Link href="/about" className="text-[var(--color-accent)] text-2xl group">
          Get to know me{" "}
          <i className="fas fa-arrow-right transition-transform duration-700 group-hover:translate-x-5 inline-block" />
        </Link>
      </div>
    </section>
  );
}