"use client";

import { useReveal } from "../hooks/useReveal";

const points = [
  {
    title: "Too many freelancers",
    body: "Partial context, no single owner, and you become the project manager by accident.",
  },
  {
    title: "Unclear timelines",
    body: "Scope drifts quietly. You only learn late, when deadlines are already gone.",
  },
  {
    title: "Unmaintainable code",
    body: "It works once. Docs are thin. The next change costs more than the first build.",
  },
];

export default function Problem() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="pb-16 pt-8 md:pb-24 md:pt-12">
      <div className="container-site">
        <div className="reveal mb-10 max-w-5xl md:mb-12">
          <h2 className="display-lg mb-5 text-main">
            Building software should not mean managing five freelancers and
            missed deadlines.
          </h2>
          <p className="lead max-w-3xl">
            One focused team. Fixed milestones. Weekly updates. Source code that
            is yours from day one.
          </p>
        </div>

        <div className="reveal frame grid md:grid-cols-3">
          {points.map((p, i) => (
            <article
              key={p.title}
              className={`p-6 md:p-10 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}
            >
              <p className="eyebrow mb-8">The problem · 0{i + 1}</p>
              <h3 className="mb-2 text-2xl tracking-[-0.035em] text-main">{p.title}</h3>
              <p className="text-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
