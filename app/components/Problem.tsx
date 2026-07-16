"use client";

import { useReveal } from "../hooks/useReveal";

const pains = [
  {
    title: "Too many freelancers",
    description:
      "Partial context, no single owner, and you become the project manager by accident.",
  },
  {
    title: "Unclear timelines",
    description:
      "Scope drifts quietly. You only learn late, when deadlines are already gone.",
  },
  {
    title: "Unmaintainable code",
    description:
      "It works once. Docs are thin. The next change costs more than the first build.",
  },
];

export default function Problem() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-3xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[2.65rem] tracking-[-0.035em] leading-[1.1] text-main mb-5 text-balance">
            Building software should not mean managing five freelancers and missed deadlines.
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed max-w-[40rem]">
            One focused team. Fixed milestones. Weekly updates. Source code that is yours from day one.
          </p>
        </div>

        <div className="reveal border-t border-line">
          {pains.map((pain, i) => (
            <div
              key={pain.title}
              className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 md:py-8 border-b border-line stagger-${i + 1}`}
            >
              <div className="md:col-span-1">
                <span className="font-mono text-[12px] text-faint tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display font-semibold text-lg md:text-xl tracking-tight text-main">
                  {pain.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm md:text-[15px] text-muted leading-relaxed max-w-xl">
                  {pain.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
