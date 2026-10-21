"use client";

import { FormEvent, useState } from "react";
import DitherScene from "./DitherScene";
import { openMailto, sendEnquiry } from "../lib/enquiry";

interface CTAProps {
  onStart: () => void;
}

export default function CTA({ onStart }: CTAProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const subject = "Discovery call request";
    const message = "I'd like to book a discovery call.";
    if (await sendEnquiry({ subject, email, message })) {
      setStatus("sent");
      return;
    }
    setStatus("idle");
    openMailto(subject, `Hi Orbit1Lab,\n\n${message}\n\n${email}`);
  };

  return (
    <section id="contact" className="pb-16 md:pb-24">
      <div className="container-site">
        <div className="relative overflow-hidden">
          <DitherScene variant="haze" seed={5} className="absolute inset-0" />
          <div className="relative px-6 pb-8 pt-16 text-center text-[#162429] md:px-12 md:pt-24">
            <p className="eyebrow mb-6 !text-[#376f9c]">A clear way to build your next product</p>
            <h2 className="mx-auto mb-5 max-w-4xl text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.05em]">
              Ready to build something real?
              <br />
              <span className="text-[#3e6650]">Let&apos;s plan it together.</span>
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-[#52636c]">
              Free 30-minute discovery call, or a free estimate. Clear next steps. No pressure.
            </p>

            <form onSubmit={onSubmit} className="mx-auto max-w-xl text-left">
              <label htmlFor="cta-email" className="mb-2 block text-xs text-[#52636c]">
                Work email
              </label>
              {status === "sent" ? (
                <p
                  role="status"
                  className="flex h-12 items-center border border-[#162429]/25 bg-[#f4f5f2]/90 px-4 text-[#162429]"
                >
                  Thanks. We will email {email} to set up the call.
                </p>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="cta-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 flex-1 border border-[#162429]/25 bg-[#f4f5f2]/90 px-4 text-[#162429] outline-none placeholder:text-[#7d8b90] focus:border-[#376f9c]"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn h-12 bg-[#162429] px-6 text-[#e6ebe8] hover:bg-[#1f3a42] disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Book a call"} <span className="arrow">→</span>
                  </button>
                </div>
              )}
              <p className="mt-3 text-center text-xs text-[#52636c]">
                Prefer a form?{" "}
                <button type="button" onClick={onStart} className="underline underline-offset-2 hover:text-[#162429]">
                  Tell us about the project
                </button>
              </p>
            </form>

            <div className="mt-16 flex justify-between border-t border-[#162429]/15 pt-4 text-xs text-[#52636c]">
              <span>Bring the problem.</span>
              <span>We bring the plan.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
