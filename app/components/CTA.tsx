"use client";

import { useReveal } from "../hooks/useReveal";

interface CTAProps {
  onStart: () => void;
}

export default function CTA({ onStart }: CTAProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="section border-t border-line pt-16 md:pt-20">
      <div className="container-site">
        <div className="reveal max-w-2xl">
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.04em] text-main mb-5 text-balance">
            Have an idea? Let us discuss it.
          </h2>
          <p className="text-base md:text-lg text-muted leading-relaxed mb-9 max-w-lg">
            Free 30-minute discovery call, or a free estimate. Clear next steps. No pressure.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
            <button onClick={onStart} className="btn-primary">
              Book a discovery call
            </button>
            <a
              href="mailto:connect@orbit1lab.com?subject=Free%20estimate%20request"
              className="btn-secondary"
            >
              Email for a free estimate
            </a>
          </div>

          <p className="text-[13px] text-faint">
            <a
              href="mailto:connect@orbit1lab.com"
              className="text-muted hover:text-main transition-colors"
            >
              connect@orbit1lab.com
            </a>
            <span className="mx-2 opacity-40">/</span>
            Pune, India
          </p>
        </div>
      </div>
    </section>
  );
}
