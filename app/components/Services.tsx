"use client";

import { useReveal } from "../hooks/useReveal";

const services = [
  {
    title: "AI solutions",
    description: "Practical AI that saves hours and fits your workflows.",
    items: ["Chatbots and support agents", "Internal AI tools", "Document automation", "RAG over your data"],
  },
  {
    title: "Web applications",
    description: "Product-grade web software people can rely on.",
    items: ["SaaS platforms", "Dashboards", "Customer portals"],
  },
  {
    title: "Mobile apps",
    description: "Cross-platform when your product needs a pocket.",
    items: ["iOS and Android", "Flutter", "MVP launches"],
  },
  {
    title: "Cloud and DevOps",
    description: "Reproducible deploys, not one-off server magic.",
    items: ["CI/CD", "Docker", "AWS and Azure"],
  },
];

export default function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="services" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal max-w-2xl mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-4">
            What we build
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed">
            Outcomes first. Stack second.
          </p>
        </div>

        <div className="reveal space-y-0 border-t border-line">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-8 md:py-10 border-b border-line transition-colors duration-400 hover:bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)] -mx-4 px-4 md:-mx-6 md:px-6"
            >
              <div className="lg:col-span-1">
                <span className="font-mono text-[12px] text-faint tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display font-semibold text-xl md:text-2xl tracking-tight text-main mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed max-w-sm">
                  {service.description}
                </p>
              </div>
              <div className="lg:col-span-7 flex items-center">
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="text-sm text-main/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
