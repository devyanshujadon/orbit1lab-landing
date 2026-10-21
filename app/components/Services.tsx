"use client";

import { useEffect, useRef, useState } from "react";
import { BrandLockup } from "./BrandMark";

const services = [
  {
    title: "AI solutions",
    body: "Practical AI that saves hours and fits your workflows.",
    items: ["Support agents", "Internal copilots", "Document automation", "RAG systems"],
  },
  {
    title: "Web applications",
    body: "Product-grade web software people can rely on.",
    items: ["SaaS platforms", "Dashboards", "Customer portals"],
  },
  {
    title: "Mobile apps",
    body: "Cross-platform when your product needs a pocket.",
    items: ["iOS and Android", "Flutter", "MVP launches"],
  },
  {
    title: "Cloud and DevOps",
    body: "Reproducible deploys, not one-off server magic.",
    items: ["CI/CD", "Docker", "AWS and Azure"],
  },
];

const total = services.reduce((n, s) => n + s.items.length, 0);

export default function Services({ onContact }: { onContact?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(total);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.75 - r.top) / (r.height * 0.55);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * total));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  let n = 0;

  return (
    <section id="services" ref={ref} className="py-6 md:py-10">
      <div className="container-site">
        <div className="panel-inverse p-6 md:p-12">
          <p className="eyebrow mb-5">What we build</p>
          <h2 className="display-lg mb-5 max-w-3xl text-main">
            All of it.
            <br />
            One connected team.
          </h2>
          <p className="mb-12 max-w-2xl text-muted">
            Outcomes first, stack second. From the first AI feature to the deploy
            pipeline, bring the work to one team.
          </p>

          <div className="grid gap-8 xl:grid-cols-12">
            <div className="grid gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 xl:col-span-8">
              {services.map((s, col) => (
                <div key={s.title}>
                  <div className="mb-3 flex items-baseline justify-between text-xs text-muted">
                    <span>{s.title}</span>
                    <span className="mono">0{col + 1}</span>
                  </div>
                  <ul className="space-y-2">
                    {s.items.map((item) => {
                      const on = n++ < lit;
                      return (
                        <li
                          key={item}
                          className={`flex h-16 items-start gap-2 border p-3 text-sm transition-colors duration-500 ${
                            on
                              ? "border-transparent bg-[#98bbd4] text-[#12272d]"
                              : "border-line text-main"
                          }`}
                        >
                          <span className={`transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden>
                            ✓
                          </span>
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 text-xs text-muted">{s.body}</p>
                </div>
              ))}
            </div>

            <aside className="self-start border-t-2 border-[#98bbd4] bg-[#dfe3e0] p-6 text-[#162429] xl:col-span-4">
              <div className="mb-6 flex items-center justify-between">
                <BrandLockup size="sm" tone="light" />
                <span className="text-[10px] uppercase tracking-[0.08em] text-[#52636c]">One team</span>
              </div>
              <p className="text-5xl tracking-[-0.055em]">
                $5k<span className="text-base tracking-normal text-[#52636c]"> / starter MVP</span>
              </p>
              <p className="mt-2 mb-6 text-xs text-[#52636c]">
                Prices in USD. Final quotes depend on scope.
              </p>
              <ul className="mb-6 divide-y divide-[#162429]/10 border-y border-[#162429]/10 text-sm">
                <li className="flex justify-between py-2.5">
                  <span className="text-[#52636c]">Typical MVP</span>
                  <span>2–8 weeks</span>
                </li>
                <li className="flex justify-between py-2.5">
                  <span className="text-[#52636c]">Code ownership</span>
                  <span>100%</span>
                </li>
                <li className="flex justify-between py-2.5">
                  <span className="text-[#52636c]">Updates</span>
                  <span>Weekly demos</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={onContact}
                className="btn w-full bg-[#162429] text-[#e6ebe8] hover:bg-[#1f3a42]"
              >
                Get an estimate <span className="arrow">→</span>
              </button>
            </aside>
          </div>

          <p className="mt-8 text-xs text-muted">
            <span className="text-main">
              {lit} / {total}
            </span>{" "}
            capabilities. One shared context.
          </p>
        </div>
      </div>
    </section>
  );
}
