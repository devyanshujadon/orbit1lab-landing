"use client";

import { useEffect, useState } from "react";
import DitherScene from "./DitherScene";

interface HeroProps {
  onBookCall: () => void;
  onEstimate: () => void;
}

const stages = [
  {
    tab: "Discover",
    title: "Goals, constraints, and fit",
    rows: [
      { label: "Free call", value: "30 minutes, no pitch deck" },
      { label: "The problem", value: "What it costs you today" },
      { label: "The fit", value: "Whether we are the right team" },
    ],
  },
  {
    tab: "Plan",
    title: "Scope you can hold us to",
    rows: [
      { label: "Milestones", value: "Fixed, with clear deliverables" },
      { label: "Stack", value: "A short, proven set" },
      { label: "Timeline", value: "Typical MVP in 2–8 weeks" },
    ],
  },
  {
    tab: "Build",
    title: "Working software, every week",
    rows: [
      { label: "Weekly demo", value: "See progress, not slides" },
      { label: "Written status", value: "What shipped and what is next" },
      { label: "Scope changes", value: "Approved before work starts" },
    ],
  },
  {
    tab: "Launch",
    title: "Deploy, document, hand off",
    rows: [
      { label: "Production", value: "Deployed and monitored" },
      { label: "Docs", value: "Written for your next hire" },
      { label: "Ownership", value: "Repos and credentials transfer" },
    ],
  },
];

const STAGE_MS = 4200;

export default function Hero({ onBookCall, onEstimate }: HeroProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % stages.length), STAGE_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  const stage = stages[active];

  return (
    <section className="pt-[4.25rem]">
      <div className="container-site grid gap-12 py-12 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="mb-6 text-sm text-muted">For founders, startups and growing teams</p>
          <h1 className="display-xl mb-6 text-main">
            AI-powered software, built to ship. By one team you can actually reach.
          </h1>
          <p className="lead mb-8 max-w-xl">
            MVPs, internal tools, and product builds with clear timelines, fixed
            milestones, and source code that is yours from day one.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onBookCall} className="btn btn-primary">
              Book a call
            </button>
            <button type="button" onClick={onEstimate} className="btn btn-secondary">
              Get an estimate
            </button>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-line pt-6">
            {[
              { v: "2–8 wks", l: "Typical MVP range" },
              { v: "100%", l: "Code ownership" },
              { v: "30 min", l: "Free discovery call" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="text-2xl tracking-[-0.04em] text-main">{s.v}</dt>
                <dd className="mt-1 text-xs text-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[4/4.4] w-full overflow-hidden sm:aspect-[8/9]">
          <DitherScene variant="day" seed={3} className="absolute inset-0" />
          <div className="relative flex h-full flex-col p-5 sm:p-8">
            <p className="eyebrow eyebrow--dot !text-[#1c3f3a]">From brief to launch</p>
            <p className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.045em] text-[#1c3f3a]">
              A brief is a start.
              <br />
              Shipping comes next.
            </p>

            <div className="mt-auto">
              <div className="bg-[#eef0ec]/95 p-4 text-[#162429] backdrop-blur-sm sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.08em] text-[#52636c]">
                    {String(active + 1).padStart(2, "0")} · {stage.tab}
                  </p>
                  <p className="text-xs text-[#52636c]">Your project</p>
                </div>
                <p key={stage.title} className="mb-4 text-lg tracking-[-0.03em] sm:text-xl">
                  {stage.title}
                </p>
                <ul className="divide-y divide-[#162429]/10">
                  {stage.rows.map((r) => (
                    <li key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
                      <span className="text-xs text-[#52636c]">{r.label}</span>
                      <span className="text-right text-sm">{r.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 flex items-stretch bg-[#162429]/90 p-1.5 backdrop-blur-sm">
                {stages.map((s, i) => (
                  <button
                    key={s.tab}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`relative flex-1 py-2.5 text-xs transition-colors sm:text-sm ${
                      i === active ? "bg-[#eef0ec] text-[#162429]" : "text-[#e6ebe8]/80 hover:text-[#e6ebe8]"
                    }`}
                  >
                    {s.tab}
                    {i === active && (
                      <span
                        key={`${active}-${paused}`}
                        className={`absolute bottom-1 left-2 right-2 h-px origin-left bg-[#162429] ${
                          paused ? "" : "animate-[grow_4.2s_linear_forwards]"
                        }`}
                      />
                    )}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="w-10 text-xs text-[#e6ebe8]/80 hover:text-[#e6ebe8]"
                  aria-label={paused ? "Play" : "Pause"}
                >
                  {paused ? "▶" : "❚❚"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
