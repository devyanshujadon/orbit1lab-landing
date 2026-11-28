"use client";

import Link from "next/link";
import { BrandLockup } from "./BrandMark";

interface FooterProps {
  onContact?: () => void;
  onEstimate?: () => void;
}

const explore = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "/blog" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer({ onContact, onEstimate }: FooterProps) {
  return (
    <footer className="panel-inverse">
      <div className="container-site pt-16 md:pt-24">
        <div className="flex flex-col gap-8 pb-14 md:flex-row md:items-end md:justify-between md:pb-20">
          <div>
            <h2 className="display-lg mb-5 text-main">
              Bring the problem.
              <br />
              Leave with software that ships.
            </h2>
            <p className="max-w-lg text-muted">
              AI-powered software for startups and growing businesses. MVPs, internal
              tools, and web apps with full code ownership.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={onContact} className="btn btn-light">
              Book a call <span className="arrow">→</span>
            </button>
            <button type="button" onClick={onEstimate} className="btn btn-ghost-light">
              Get an estimate
            </button>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line py-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="mb-4">
              <BrandLockup size="lg" />
            </p>
            <p className="text-sm text-muted">Your product team.</p>
            <p className="text-sm text-muted">One clear process.</p>
            <a
              href="mailto:connect@orbit1lab.com"
              className="mt-3 inline-block text-xs text-muted hover:text-main"
            >
              connect@orbit1lab.com
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-6">
            <p className="mb-4 text-[11px] uppercase tracking-[0.08em] text-faint">Explore</p>
            <ul className="space-y-2">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-main transition-colors hover:text-main">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 text-[11px] uppercase tracking-[0.08em] text-faint">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:connect@orbit1lab.com" className="text-main hover:text-main">
                  Email us
                </a>
              </li>
              <li className="text-muted">Pune, Maharashtra, India</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Orbit1Lab</p>
          <div className="flex gap-5">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-main">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
