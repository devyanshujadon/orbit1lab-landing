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
    description: "Validate an idea with a focused first version.",
    features: [
      "Scoped MVP definition",
      "Core user flows",
      "Production deployment",
      "2-6 week typical range",
      "Handoff documentation",
    ],
    cta: "Discuss MVP scope",
    featured: false,
  },
  {
    name: "Growth product",
    price: "$15k–45k",
    period: "per project",
    description: "Full product build with more features and polish.",
    features: [
      "Multi-feature roadmap",
      "Auth, roles, dashboards",
      "AI features where useful",
      "CI/CD and cloud setup",
      "Launch support",
    ],
    cta: "Plan a product build",
    featured: true,
  },
  {
    name: "Dedicated partnership",
    price: "From $4k",
    period: "per month",
    description: "Ongoing product engineering as an embedded team.",
    features: [
      "Retainer or dedicated capacity",
      "Continuous delivery",
      "Priority support",
      "Architecture ownership",
      "Flexible monthly scope",
    ],
    cta: "Request a quote",
    featured: false,
  },
];

export default function Pricing({ onContact }: PricingProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="pricing" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-2xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-4">
            Transparent pricing
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            Prices in USD. Final quotes depend on scope. These ranges help you plan early.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-0 border border-line rounded-xl overflow-hidden">
          {plans.map((plan, i) => (
            <article
              key={plan.name}
              className={`relative flex flex-col p-6 md:p-8 border-b md:border-b-0 md:border-r border-line last:border-r-0 last:border-b-0 ${
                plan.featured
                  ? "bg-[var(--bg-elevated)]"
                  : "bg-transparent"
              } stagger-${i + 1}`}
            >
              {plan.featured && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Popular
                </span>
              )}
              <h3 className="font-display font-semibold text-[15px] tracking-tight text-main">
                {plan.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                <p className="font-display font-bold text-3xl tracking-tight tabular-nums text-main">
                  {plan.price}
                </p>
                <span className="text-sm text-faint">{plan.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted leading-relaxed mb-6 min-h-[2.75rem]">
                {plan.description}
              </p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onContact}
                className={plan.featured ? "btn-primary w-full" : "btn-secondary w-full"}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
