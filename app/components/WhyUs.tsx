"use client";

import { useReveal } from "../hooks/useReveal";

const reasons = [
  { title: "Weekly updates", body: "Working software and a written status every week." },
  { title: "Direct builders", body: "Talk to the people writing the code." },
  { title: "Fixed milestones", body: "Clear deliverables. Scope changes approved first." },
  { title: "Code ownership", body: "Repos, credentials, and docs transfer with the project." },
  { title: "No hidden costs", body: "Extras are approved in writing before they start." },
  { title: "Maintainable stack", body: "Software another engineer can extend after handoff." },
];

export default function WhyUs() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section">
      <div className="container-site">
        <div className="reveal frame bg-sage p-6 md:p-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-5">Why work with us</p>
              <h2 className="display-lg mb-5 text-main">Built around the way you work.</h2>
              <p className="text-muted">
                How we run engagements from kickoff through handoff, whether you are a
                solo founder or a product team.
              </p>
            </div>
            <ul className="grid self-start sm:grid-cols-2 lg:col-span-7">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-3 border-t border-line py-5 sm:pr-6">
                  <span className="text-accent" aria-hidden>
                    ✓
                  </span>
                  <span>
                    <span className="block text-main">{r.title}</span>
                    <span className="mt-1 block text-sm text-muted">{r.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
