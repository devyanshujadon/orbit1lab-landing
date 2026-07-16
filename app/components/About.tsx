"use client";

import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main text-balance">
              Why Orbit1Lab exists
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-xl md:text-2xl font-display font-semibold text-main tracking-tight leading-snug max-w-[36rem]">
              Software development has become unnecessarily complicated. We make building software simple, transparent, and predictable.
            </p>
            <p className="text-base text-muted leading-relaxed max-w-[38rem]">
              Orbit1Lab is a software studio in Pune. We work closely with founders and product teams on AI systems, backends, and web products that are ready for real users.
            </p>
            <p className="text-base text-muted leading-relaxed max-w-[38rem]">
              You get direct access to the people building the product, clear milestones, and a clean handoff when the work is done.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 pt-6 border-t border-line">
              {[
                { label: "Based in", value: "Pune, India" },
                { label: "Model", value: "Boutique studio" },
                {
                  label: "Email",
                  value: "connect@orbit1lab.com",
                  href: "mailto:connect@orbit1lab.com",
                },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`py-4 sm:py-5 sm:pr-6 ${
                    i > 0 ? "sm:pl-6 border-t sm:border-t-0 sm:border-l border-line" : ""
                  }`}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint mb-1.5">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm font-semibold text-main hover:text-[var(--accent)] transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-main">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
