"use client";

import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section !pt-0">
      <div className="container-site">
        <div className="reveal grid gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16 md:pt-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">About</p>
            <h2 className="display-md text-main">Why Orbit1Lab exists</h2>
          </div>
          <div className="max-w-2xl space-y-5 lg:col-span-8">
            <p className="text-2xl leading-snug tracking-[-0.03em] text-main">
              Software development has become unnecessarily complicated. We make
              building software simple, transparent, and predictable.
            </p>
            <p className="text-muted">
              Orbit1Lab is a software studio in Pune. We work with founders and
              product teams on AI systems, backends, and web products ready for
              real users.
            </p>
            <p className="text-muted">
              You get direct access to the people building the product, clear
              milestones, and a clean handoff when the work is done.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
