"use client";

import { useReveal } from "../hooks/useReveal";

const technologies = [
  "Next.js",
  "React",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Azure",
  "OpenAI",
  "Supabase",
  "Flutter",
];

export default function TechStack() {
  const ref = useReveal<HTMLElement>();
  const loop = [...technologies, ...technologies];

  return (
    <section ref={ref} className="py-14 md:py-16 overflow-hidden border-t border-line" aria-label="Technologies">
      <div className="container-site mb-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <h2 className="font-display font-bold text-xl md:text-2xl tracking-[-0.03em] text-main">
            Stack we ship with
          </h2>
          <p className="text-sm text-muted max-w-xs">
            A short, proven set. Not every library on the internet.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-12 md:w-28 z-10 bg-gradient-to-r from-[var(--bg)] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 md:w-28 z-10 bg-gradient-to-l from-[var(--bg)] to-transparent pointer-events-none" />

        <div className="flex w-max animate-marquee items-center py-1">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="mx-3 md:mx-4 text-sm md:text-[15px] font-medium text-main/70 whitespace-nowrap"
            >
              {name}
              <span className="ml-6 md:ml-8 text-faint/40" aria-hidden>
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
