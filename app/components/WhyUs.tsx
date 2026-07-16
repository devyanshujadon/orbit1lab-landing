"use client";

import { useReveal } from "../hooks/useReveal";

const reasons = [
  {
    title: "Weekly progress updates",
    description: "Working software and a written status every week.",
  },
  {
    title: "Direct communication",
    description: "Talk to the people building the product.",
  },
  {
    title: "Fixed milestones",
    description: "Clear deliverables per phase. Scope changes approved first.",
  },
  {
    title: "Source code ownership",
    description: "Repos, credentials, and docs transfer with the project.",
  },
  {
    title: "No hidden costs",
    description: "Extras are approved in writing before they start.",
  },
  {
    title: "Maintainable stack",
    description: "Software another engineer can extend after handoff.",
  },
];

export default function WhyUs() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-2xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-4">
            Why work with us
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            How we run engagements, from kickoff through handoff.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-2 border-t border-line">
          {reasons.map((reason, i) => (
            <article
              key={reason.title}
              className={`py-7 md:py-8 border-b border-line sm:odd:pr-8 sm:even:pl-8 sm:even:border-l ${
                i >= reasons.length - 2 ? "" : ""
              } stagger-${Math.min(i + 1, 4)}`}
            >
              <h3 className="font-display font-semibold text-base md:text-[1.05rem] text-main tracking-tight mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed max-w-sm">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
