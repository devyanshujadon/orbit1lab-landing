"use client";

import { useReveal } from "../hooks/useReveal";

const steps = [
  { title: "Discovery", description: "Goals, constraints, users, and success criteria before any build." },
  { title: "Planning", description: "Scope, milestones, stack, and a timeline you can hold us to." },
  { title: "Design", description: "UX flows and UI that match how people actually use the product." },
  { title: "Development", description: "Working software in short cycles with weekly demos." },
  { title: "Testing", description: "QA on critical paths, edge cases, and launch readiness." },
  { title: "Launch", description: "Deploy, handoff docs, and go-live support." },
  { title: "Support", description: "Optional maintenance, improvements, and next features." },
];

export default function Process() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="process" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-2xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-4">
            How work gets done
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            A clear path from brief to launch, with visibility at every stage.
          </p>
        </div>

        <ol className="reveal relative">
          {/* Vertical line on desktop */}
          <div
            className="hidden md:block absolute left-[1.15rem] top-3 bottom-3 w-px bg-[var(--border)]"
            aria-hidden
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 md:pb-10 last:pb-0"
            >
              <div className="md:col-span-4 flex items-start gap-4">
                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-page font-mono text-[11px] text-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-semibold text-base md:text-lg text-main tracking-tight pt-1.5">
                  {step.title}
                </h3>
              </div>
              <div className="md:col-span-8 md:pt-1.5 pl-[3.25rem] md:pl-0">
                <p className="text-sm md:text-[15px] text-muted leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
