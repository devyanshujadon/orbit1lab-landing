"use client";

import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";

const demos = [
  {
    tab: "Support desk",
    title: "AI customer support desk",
    body: "Support inbox with AI draft replies, knowledge-base retrieval, and human escalation.",
    stack: ["Next.js", "OpenAI", "PostgreSQL"],
    parts: ["AI draft replies", "Knowledge-base retrieval", "Human escalation"],
  },
  {
    tab: "Ops dashboard",
    title: "Operations dashboard",
    body: "Internal ops console with live metrics, role-based access, and exportable reports.",
    stack: ["React", "FastAPI", "Postgres"],
    parts: ["Live metrics", "Role-based access", "Exportable reports"],
  },
  {
    tab: "Booking",
    title: "Appointment booking",
    body: "Scheduling with calendar slots, reminders, and admin management as a reusable pattern.",
    stack: ["Next.js", "Node", "Supabase"],
    parts: ["Calendar slots", "Reminders", "Admin management"],
  },
  {
    tab: "Documents",
    title: "Document automation",
    body: "Upload, extract, validate, export. Real document workflows with AI assist.",
    stack: ["Python", "FastAPI", "Docker"],
    parts: ["Upload and extract", "Validate", "Export"],
  },
];

const SLIDE_MS = 7000;

export default function Demos({ onContact }: { onContact?: () => void }) {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % demos.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  const d = demos[active];
  const go = (dir: number) => setActive((a) => (a + dir + demos.length) % demos.length);

  return (
    <section id="work" ref={ref} className="pb-20 md:pb-28">
      <div className="container-site">
        <div className="reveal mb-10 max-w-4xl md:mb-12">
          <h2 className="display-lg mb-5 text-main">Builds and demos that show how we ship.</h2>
          <p className="lead max-w-3xl">
            Demo builds of the patterns we ship: AI in the workflow, internal tools, and
            the product plumbing in between.
          </p>
        </div>

        <div className="reveal frame p-6 md:p-12">
          <div key={active} className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col">
              <h3 className="display-md mb-4 text-main">{d.title}</h3>
              <p className="mb-8 max-w-md text-muted">{d.body}</p>
              <ul className="mb-8 flex flex-wrap gap-2">
                {d.stack.map((t) => (
                  <li key={t} className="border border-line px-2.5 py-1 text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              {onContact && (
                <button type="button" onClick={onContact} className="btn btn-primary mt-auto self-start">
                  Build something like this <span className="arrow">→</span>
                </button>
              )}
            </div>

            <div>
              <p className="eyebrow mb-3">Case {String(active + 1).padStart(2, "0")}</p>
              <p className="display-stat mb-4 text-main">{d.parts.length} parts.</p>
              <p className="mb-6 text-lg text-muted">One shipped workflow.</p>
              <ul className="grid border-t border-line sm:grid-cols-3">
                {d.parts.map((p, i) => (
                  <li key={p} className={`pt-5 ${i > 0 ? "sm:pl-5" : ""}`}>
                    <p className="text-2xl tracking-[-0.04em] text-main">0{i + 1}</p>
                    <p className="mt-1 text-sm text-muted">{p}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {demos.map((x, i) => (
                <button
                  key={x.tab}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative pb-2 text-sm transition-colors ${
                    i === active ? "text-main" : "text-muted hover:text-main"
                  }`}
                >
                  {x.tab}
                  {i === active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)]" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="text-xs text-muted hover:text-main"
              >
                {paused ? "▶ Play" : "❚❚ Pause"}
              </button>
              <span className="mono text-faint">
                {String(active + 1).padStart(2, "0")} / {String(demos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                className="flex h-9 w-9 items-center justify-center border border-line text-main hover:border-strong"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="flex h-9 w-9 items-center justify-center border border-line text-main hover:border-strong"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
