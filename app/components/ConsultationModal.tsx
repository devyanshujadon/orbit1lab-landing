"use client";

import { useEffect, useState, FormEvent } from "react";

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
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const title =
    intent === "estimate" ? "Get a free estimate" : "Book a discovery call";
  const subtitle =
    intent === "estimate"
      ? "Tell us what you want to build. We will reply with a rough range, timeline, and fit."
      : "A free 30-minute conversation. No pitch deck. We will figure out if we can help.";

  const handleClose = () => {
    setSubmitted(false);
    setForm({ name: "", email: "", company: "", message: "" });
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        setForm({ name: "", email: "", company: "", message: "" });
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${intent === "estimate" ? "Estimate request" : "Discovery call"}${
        form.company ? ` - ${form.company}` : ""
      }`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.company ? `Company: ${form.company}` : null,
        `Intent: ${intent === "estimate" ? "Free estimate" : "Discovery call"}`,
        "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n")
    );
    window.location.href = `mailto:connect@orbit1lab.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-lg border border-line bg-[var(--bg)] px-3.5 py-2.5 text-sm text-main outline-none placeholder:text-faint focus:ring-2 focus:ring-[var(--ring)] transition-shadow duration-300";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-title"
    >
      <div
        className="absolute inset-0 bg-[var(--text)]/40 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-xl border border-line bg-elevated shadow-[var(--shadow-ambient)] animate-fade-up"
        style={{ animationFillMode: "forwards" }}
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-line sticky top-0 bg-elevated z-10">
          <div>
            <h2
              id="consultation-title"
              className="font-display font-semibold text-lg tracking-tight text-main"
            >
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted leading-relaxed">{subtitle}</p>
          </div>
          <button
            onClick={handleClose}
            className="shrink-0 h-9 w-9 rounded-lg border border-line flex items-center justify-center text-muted hover:text-main transition-colors"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-5 py-5">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden>
                  <path d="M5 11.5l4 4 8-9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-base text-main mb-2">
                Your email client should open next
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                If it does not, write us at{" "}
                <a href="mailto:connect@orbit1lab.com" className="link-accent">
                  connect@orbit1lab.com
                </a>
                .
              </p>
              <button onClick={handleClose} className="mt-7 btn-primary mx-auto">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-muted mb-1.5">
                    Name *
                  </label>
                  <input
                    id="name"
                    required
                    className={inputClass}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-muted mb-1.5">
                    Work email *
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className={inputClass}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="block text-xs font-medium text-muted mb-1.5">
                  Company / project
                </label>
                <input
                  id="company"
                  className={inputClass}
                  placeholder="Optional"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-muted mb-1.5">
                  What do you want to build? *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Idea, problem, timeline, budget band if you have one"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <p className="text-xs text-faint">Opens your email client.</p>
                <button type="submit" className="btn-primary shrink-0">
                  Continue
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
