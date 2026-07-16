"use client";

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const faqs = [
  {
    q: "Who owns the code?",
    a: "You do. On paid project work, source code, repositories, and relevant credentials transfer to you.",
  },
  {
    q: "How long does development take?",
    a: "A focused MVP often lands in 2-8 weeks depending on scope. Larger products run in phased milestones agreed in planning.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes. We are happy to sign a mutual NDA before detailed discussions about your product or data.",
  },
  {
    q: "Do you provide maintenance after launch?",
    a: "Yes, optionally. Many clients start with a project and move to a light retainer for fixes and small improvements.",
  },
  {
    q: "Can you work with our existing system?",
    a: "Often yes. In discovery we assess fit and recommend the cleanest path, whether that is integration or a rebuild.",
  },
  {
    q: "How do you keep projects on track?",
    a: "Fixed milestones, weekly demos, and direct communication with the people building the product. Scope changes are agreed before work starts.",
  },
  {
    q: "What do I get from a discovery call?",
    a: "A 30-minute conversation about your problem, approach options, a timeline ballpark, and whether we are a good fit.",
  },
  {
    q: "Do you work outside India?",
    a: "Yes. We are based in Pune and work with remote clients. Communication is async-friendly with scheduled calls as needed.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useReveal<HTMLElement>();

  return (
    <section id="faq" ref={ref} className="section border-t border-line">
      <div className="container-site">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.035em] text-main mb-3 sticky top-24">
              Common questions
            </h2>
            <p className="text-base text-muted max-w-xs">
              Answers to the questions we hear most often.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-line">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-semibold text-[15px] md:text-base text-main tracking-tight pr-2 group-hover:text-[var(--accent)] transition-colors duration-300">
                      {faq.q}
                    </span>
                    <span
                      className={`shrink-0 text-faint text-lg leading-none transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isOpen ? "rotate-45 text-main" : ""
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm md:text-[15px] text-muted leading-relaxed max-w-[40rem]">
                        {faq.a}
                      </p>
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
