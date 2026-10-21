"use client";

import { FormEvent, useEffect, useState } from "react";
import { CONTACT_EMAIL, openMailto, sendEnquiry } from "../lib/enquiry";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  intent?: "call" | "estimate";
}

export default function ConsultationModal({
  isOpen,
  onClose,
  intent = "call",
}: ConsultationModalProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");
  const [botcheck, setBotcheck] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const title = intent === "estimate" ? "Get an estimate" : "Book a call";
  const subtitle =
    intent === "estimate"
      ? "Tell us what you want to build. We will reply with a rough range, timeline, and fit."
      : "A free 30-minute conversation. No pitch deck. We will figure out if we can help.";

  const resetAndClose = () => {
    setStatus("idle");
    setBotcheck(false);
    setForm({ name: "", email: "", company: "", message: "" });
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetAndClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const subject = `${intent === "estimate" ? "Estimate" : "Discovery call"}${
      form.company ? ` - ${form.company}` : ""
    }`;
    const sent = await sendEnquiry({ subject, ...form, botcheck });
    if (sent) {
      setStatus("sent");
      return;
    }
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      ...(form.company ? [`Company: ${form.company}`] : []),
      "",
      form.message,
    ].join("\n");
    openMailto(subject, body);
    setStatus("mailto");
  };

  const field =
    "w-full border-0 border-b border-strong bg-transparent px-0 py-2.5 text-base text-main outline-none placeholder:text-faint focus:border-[var(--accent)]";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-title"
    >
      <div className="absolute inset-0 bg-[#12272d]/60 backdrop-blur-sm" onClick={resetAndClose} />
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-line bg-page">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-page px-6 pb-2 pt-6 md:px-8 md:pt-8">
          <div>
            <h2 id="consult-title" className="display-md text-main">
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-lg text-muted hover:border-strong hover:text-main"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="px-6 pb-6 pt-4 md:px-8 md:pb-8">
          {status === "sent" ? (
            <div className="py-6 text-center">
              <h3 className="mb-2 font-semibold text-main">Thanks, we have your message</h3>
              <p className="text-sm text-muted">
                We will reply to <span className="text-main">{form.email}</span>.
              </p>
              <button type="button" onClick={resetAndClose} className="btn btn-primary mt-6">
                Close
              </button>
            </div>
          ) : status === "mailto" ? (
            <div className="py-6 text-center">
              <h3 className="mb-2 font-semibold text-main">Your email client should open next</h3>
              <p className="text-sm text-muted">
                If it does not, write us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="link-accent">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              <button type="button" onClick={resetAndClose} className="btn btn-primary mt-6">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mono mb-1 block text-faint">
                    Name *
                  </label>
                  <input
                    id="name"
                    required
                    className={field}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mono mb-1 block text-faint">
                    Work email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className={field}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="mono mb-1 block text-faint">
                  Company / project
                </label>
                <input
                  id="company"
                  className={field}
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="message" className="mono mb-1 block text-faint">
                  What do you want to build? *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className={`${field} resize-none`}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />
              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-faint">Goes straight to {CONTACT_EMAIL}.</p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary shrink-0 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send"} <span className="arrow">→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
