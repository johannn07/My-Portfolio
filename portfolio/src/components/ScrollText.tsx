"use client";

interface ScrollTextProps {
  items: string[];
}

export default function ScrollText({ items }: ScrollTextProps) {
  return (
    <span className="scroll-text inline-block relative h-[1.2em] overflow-hidden align-bottom">
      <span className="scroll-inner flex flex-col">
        {items.map((item, i) => (
          <span key={i} className="text-(--color-accent) animate-scroll">{item}</span>
        ))}
      </span>
    </span>
  );
}