"use client";

import { useReveal } from "../hooks/useReveal";

interface PricingProps {
  onContact: () => void;
}

const plans = [
  {
    name: "Starter MVP",
    price: "$5k–15k",
    period: "per project",
    body: "Validate an idea with a focused first version.",
    features: [
      "Scoped MVP definition",
      "Core user flows",
      "Production deployment",
      "2–6 week typical range",
      "Handoff documentation",
    ],
    featured: false,
  },
  {
    name: "Growth product",
    price: "$15k–45k",
    period: "per project",
    body: "Full product build with more features and polish.",
    features: [
      "Multi-feature roadmap",
      "Auth, roles, dashboards",
      "AI features where useful",
      "CI/CD and cloud setup",
      "Launch support",
    ],
    featured: true,
  },
  {
    name: "Dedicated partnership",
    price: "From $4k",
    period: "per month",
    body: "Ongoing product engineering as an embedded team.",
    features: [
      "Retainer or dedicated capacity",
      "Continuous delivery",
      "Priority support",
      "Architecture ownership",
      "Flexible monthly scope",
    ],
    featured: false,
  },
];

export default function Pricing({ onContact }: PricingProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="pricing" ref={ref} className="section !pt-0">
      <div className="container-site">
        <div className="reveal mb-12 max-w-4xl md:mb-16">
          <p className="eyebrow mb-5">Transparent pricing</p>
          <h2 className="display-lg mb-5 text-main">
            Start with one project.
            <br />
            Plan early with honest ranges.
          </h2>
          <p className="lead">Prices in USD. Final quotes depend on scope.</p>
        </div>

        <div className="reveal grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`frame flex flex-col p-6 md:p-8 ${
                plan.featured ? "border-t-2 !border-t-[var(--accent)] bg-sage" : "bg-surface"
              }`}
            >
              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-main">{plan.name}</h3>
                {plan.featured && <span className="eyebrow">Most common</span>}
              </div>
              <p className="text-5xl tracking-[-0.055em] text-main">{plan.price}</p>
              <p className="mt-2 text-sm text-muted">{plan.period}</p>
              <p className="mt-5 mb-6 text-muted">{plan.body}</p>
              <ul className="mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 border-t border-line py-3 text-sm text-main">
                    <span className="text-accent" aria-hidden>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onContact}
                  className={`btn ${plan.featured ? "btn-primary" : "btn-secondary"}`}
                >
                  {plan.featured ? "Plan a product build" : "Discuss scope"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
