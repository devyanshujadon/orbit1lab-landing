"use client";

import { useReveal } from "../hooks/useReveal";

const demos = [
  {
    title: "AI customer support desk",
    description:
      "Support inbox with AI draft replies, knowledge-base retrieval, and human escalation.",
    stack: ["Next.js", "OpenAI", "PostgreSQL"],
  },
  {
    title: "Operations dashboard",
    description:
      "Internal ops console with live metrics, role-based access, and exportable reports.",
    stack: ["React", "FastAPI", "Postgres"],
  },
  {
    title: "Appointment booking",
    description:
      "Scheduling with calendar slots, reminders, and admin management as a reusable pattern.",
    stack: ["Next.js", "Node", "Supabase"],
  },
  {
    title: "Document automation",
    description:
      "Upload, extract, validate, export. Real document workflows with AI assist.",
    stack: ["Python", "FastAPI", "Docker"],
  },
];

export default function Demos() {
  const ref = useReveal<HTMLElement>();
  const [featured, ...rest] = demos;

  return (
    <section id="work" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-2xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-4">
            Selected work and demos
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            Product builds and prototypes that show how we design, ship, and hand off software.
          </p>
        </div>

        {/* Featured */}
        <article className="reveal mb-10 md:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 md:pb-14 border-b border-line">
          <div className="lg:col-span-5">
            <div
              className="aspect-[4/3] rounded-xl border border-line relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, var(--accent-soft) 0%, var(--bg-elevated) 55%, var(--bg) 100%)",
              }}
            >
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
                  Featured
                </span>
                <p className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-main/10">
                  AI
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-tight text-main mb-3">
              {featured.title}
            </h3>
            <p className="text-base text-muted leading-relaxed max-w-lg mb-6">
              {featured.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {featured.stack.map((t) => (
                <span
                  key={t}
                  className="text-[12px] font-medium text-muted border border-line rounded-md px-2.5 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Rest as compact rows */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-0">
          {rest.map((demo, i) => (
            <article
              key={demo.title}
              className={`py-6 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-l border-line first:md:border-l-0 stagger-${i + 1}`}
            >
              <h3 className="font-display font-semibold text-lg tracking-tight text-main mb-2">
                {demo.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                {demo.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {demo.stack.map((t) => (
                  <span key={t} className="text-[11px] text-faint">
                    {t}
                    {demo.stack.indexOf(t) < demo.stack.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
