"use client";

import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import DitherScene from "./DitherScene";

const quotes = [
  {
    quote:
      "They treated the MVP like a real product, not a prototype dump. Weekly demos kept us aligned without me chasing updates.",
    name: "Priya Mehta",
    role: "Founder, logistics SaaS",
  },
  {
    quote:
      "Clear milestones, honest scope conversations, and code we could hand to our next hire. That is rare.",
    name: "Marcus Chen",
    role: "COO, ops platform",
  },
  {
    quote:
      "We needed AI in our support workflow without a six-month science project. They shipped something our team actually uses.",
    name: "Elena Vargas",
    role: "Head of Product, B2B marketplace",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

function Avatar({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center text-xs ${
        dark ? "bg-[#e6ebe8]/15 text-[#e6ebe8]" : "bg-sage text-main"
      }`}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/** Full-bleed dusk scene; the lead quote lights up word by word as it scrolls past. */
export function FeatureQuote() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const lead = quotes[0];
  const words = lead.quote.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setProgress(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.6))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lit = Math.round(progress * words.length);

  return (
    <section ref={ref} className="relative overflow-hidden" aria-label="Client testimonial">
      <DitherScene variant="dusk" seed={7} pixel={4} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b2440]/40 via-transparent to-transparent" />
      <div className="container-site relative flex min-h-[80vh] items-center py-24 md:min-h-[100vh]">
        <figure className="max-w-4xl md:pl-[7%]">
          <p className="eyebrow eyebrow--dot mb-6 !text-[#e6ebe8]/75">
            {lead.name} on working with us
          </p>
          <blockquote className="display-lg text-[#e6ebe8]">
            “
            {words.map((w, i) => (
              <span
                key={i}
                className="transition-opacity duration-300"
                style={{ opacity: i < lit ? 1 : 0.28 }}
              >
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
            ”
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-3">
            <Avatar name={lead.name} dark />
            <span>
              <span className="block text-[#e6ebe8]">{lead.name}</span>
              <span className="block text-xs text-[#e6ebe8]/65">{lead.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const stats = [
  { v: "2–8 wks", l: "Typical MVP range" },
  { v: "100%", l: "Code ownership on paid work" },
  { v: "Weekly", l: "Demos and written status" },
];

export default function Testimonials() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section">
      <div className="container-site">
        <div className="reveal mb-12 max-w-4xl md:mb-16">
          <p className="eyebrow mb-5">What clients say</p>
          <h2 className="display-lg mb-5 text-main">
            Good software gets used.
            <br />
            That is the whole point.
          </h2>
          <p className="lead">Real words from the people we build with.</p>
        </div>

        <dl className="reveal mb-12 grid gap-8 sm:grid-cols-3 md:mb-16">
          {stats.map((s) => (
            <div key={s.l} className="border-b border-line pb-5">
              <dt className="mb-4 text-[clamp(2.75rem,4.5vw,4rem)] leading-none tracking-[-0.055em] text-main">
                {s.v}
              </dt>
              <dd className="text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>

        <div className="reveal grid gap-4 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.name} className="card flex flex-col p-6 md:p-8">
              <blockquote className="mb-10 flex-1 text-lg leading-relaxed text-main">
                “{q.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <Avatar name={q.name} />
                <span>
                  <span className="block text-sm text-main">{q.name}</span>
                  <span className="block text-xs text-muted">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
