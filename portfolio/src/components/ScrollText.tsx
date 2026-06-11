"use client";

export default function ScrollText({ items }) {
  return (
    <span className="scroll-text inline-block relative h-[1.5em] overflow-hidden align-bottom">
      <span className="scroll-inner flex flex-col animate-scroll">
        {items.map((item, i) => (
          <span key={i} className="text-[var(--color-accent)]">{item}</span>
        ))}
      </span>
    </span>
  );
}