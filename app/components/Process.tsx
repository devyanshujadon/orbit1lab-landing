"use client";

import { useEffect, useRef, useState } from "react";
import DitherScene from "./DitherScene";

const steps = [
  {
    title: "Discovery",
    heading: "Tell us what you are building.",
    body: "Goals, constraints, and fit before any build. A free 30-minute call where we learn the problem, the users, and what success looks like.",
    note: "Your problem. Your users. Your call.",
    window: {
      label: "Discovery call",
      title: "A starting point, built around you.",
      rows: [
        ["What you are building", "The product and the problem it solves"],
        ["Who it is for", "The people who will use it every day"],
      ],
    },
  },
  {
    title: "Planning",
    heading: "Agree the scope. Review the plan.",
    body: "Scope, milestones, stack, and a timeline you can hold us to. You see the plan, the price range, and the trade-offs before anything is built.",
    note: "Scope → Milestones → Timeline.",
    window: {
      label: "Project plan",
      title: "Milestones you can hold us to",
      rows: [
        ["1", "Scope and core user flows"],
        ["2", "Stack and architecture"],
        ["3", "Milestones and timeline"],
      ],
    },
  },
  {
    title: "Build",
    heading: "Working software. Every week.",
    body: "Short cycles with weekly demos. You talk directly to the people writing the code, and scope changes are approved before work starts.",
    note: "Keep control of scope, priorities and approvals.",
    window: {
      label: "Weekly demo",
      title: "“This is what shipped this week.”",
      rows: [
        ["Written status", "What shipped and what is next"],
        ["Your feedback", "Folded into the next cycle"],
      ],
    },
  },
  {
    title: "Launch",
    heading: "Deploy, document, hand off.",
    body: "Production deployment, handoff documentation, and every repository and credential transferred to you. The code is yours.",
    note: "Optional light retainer for fixes and improvements.",
    window: {
      label: "Handoff",
      title: "Yours from day one",
      rows: [
        ["Repositories", "Transferred to your organisation"],
        ["Docs", "Written for your next engineer"],
      ],
    },
  },
];

export default function Process() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="section">
      <div className="container-site">
        <div className="mb-14 max-w-4xl md:mb-20">
          <p className="eyebrow mb-5">From your idea to your first release</p>
          <h2 className="display-lg mb-5 text-main">
            A clear path from brief to launch.
            <br />
            No guesswork in between.
          </h2>
          <p className="lead">Bring the problem. We bring the plan, the build, and the follow-through.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <nav className="hidden lg:col-span-2 lg:block" aria-label="Process steps">
            <ol className="sticky top-28">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <a
                    href={`#step-${i + 1}`}
                    className={`flex items-center justify-between border-b py-3 text-sm transition-colors ${
                      i === active ? "border-[var(--accent)] text-main" : "border-line text-muted hover:text-main"
                    }`}
                  >
                    <span>
                      <span className="mono mr-2 text-faint">0{i + 1}</span>
                      {s.title}
                    </span>
                    {i === active && <span aria-hidden>→</span>}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-20 md:space-y-28 lg:col-span-10">
            {steps.map((s, i) => {
              const numbered = /^\d$/.test(s.window.rows[0][0]);
              return (
                <div
                  key={s.title}
                  id={`step-${i + 1}`}
                  data-index={i}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  className="grid scroll-mt-28 gap-8 md:grid-cols-2 md:items-center md:gap-12"
                >
                  <div>
                    <p className="eyebrow mb-4">
                      0{i + 1} / {s.title}
                    </p>
                    <h3 className="display-md mb-5 text-main">{s.heading}</h3>
                    <p className="mb-8 text-muted">{s.body}</p>
                    <p className="border-t border-line pt-4 text-sm text-muted">{s.note}</p>
                  </div>

                  <div className="relative overflow-hidden p-4 sm:p-6">
                    <DitherScene variant="day" seed={11 + i * 5} className="absolute inset-0" />
                    <div className="relative">
                      <p className="mb-3 inline-block bg-[#162429] px-2 py-1 text-[10px] uppercase tracking-[0.08em] text-[#e6ebe8]">
                        A look inside the work
                      </p>
                      <div className="bg-[#eef0ec] p-5 text-[#162429]">
                        <div className="mb-5 flex items-center justify-between border-b border-[#162429]/10 pb-3">
                          <span className="text-sm">{s.window.label}</span>
                          <span className="text-xs text-[#52636c]">Orbit1Lab</span>
                        </div>
                        <p className="mb-5 text-xl tracking-[-0.03em]">{s.window.title}</p>
                        <ul className="space-y-3">
                          {s.window.rows.map(([a, b]) => (
                            <li key={a} className="flex gap-3 text-sm">
                              <span className="w-4 shrink-0 text-[#376f9c]">{numbered ? a : "✓"}</span>
                              {numbered ? (
                                <span>{b}</span>
                              ) : (
                                <span>
                                  <span className="block">{a}</span>
                                  <span className="block text-xs text-[#52636c]">{b}</span>
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
