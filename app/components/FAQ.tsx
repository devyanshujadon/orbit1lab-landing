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
    a: "A focused MVP often lands in 2–8 weeks depending on scope. Larger products run in phased milestones agreed in planning.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. Pricing is in USD, communication is async-friendly, and we schedule calls across time zones as needed.",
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
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useReveal<HTMLElement>();

  return (
    <section id="faq" ref={ref} className="section !pt-0">
      <div className="container-site">
        <div className="reveal grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Common questions</p>
            <h2 className="display-md mb-5 text-main">Straight answers before you book.</h2>
            <p className="text-muted">
              Still have questions? Email{" "}
              <a href="mailto:connect@orbit1lab.com" className="link-accent">
                connect@orbit1lab.com
              </a>
            </p>
          </div>

          <div className="frame bg-surface lg:col-span-8">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                    aria-expanded={isOpen}
                  >
                    <span className="text-main">{faq.q}</span>
                    <span
                      className={`text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    >
                      ⌄
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl px-5 pb-5 text-sm text-muted md:px-6">{faq.a}</p>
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
