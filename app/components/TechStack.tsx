"use client";

const featured = ["Next.js", "Python", "OpenAI", "AWS"];
const rest = [
  "React",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "Azure",
  "Supabase",
  "Flutter",
];

export default function TechStack() {
  return (
    <section className="py-16 md:py-24" aria-label="Technologies">
      <div className="container-site">
        <h2 className="display-md mb-10 text-center text-main md:mb-12">
          A short, proven stack. Not every library on the internet.
        </h2>
        <div className="frame">
          <ul className="grid grid-cols-2 border-b border-line md:grid-cols-4">
            {featured.map((t, i) => (
              <li
                key={t}
                className={`flex h-24 items-center justify-center border-line text-2xl tracking-[-0.04em] text-main md:h-28 md:text-[1.75rem] ${
                  i % 2 ? "border-l" : i > 0 ? "md:border-l" : ""
                } ${i < 2 ? "border-b md:border-b-0" : ""}`}
              >
                {t}
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-y-2 px-4 py-6 sm:grid-cols-4 md:py-8">
            {rest.map((t) => (
              <li
                key={t}
                className="flex h-14 items-center justify-center text-lg tracking-[-0.03em] text-muted transition-colors hover:text-main"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
