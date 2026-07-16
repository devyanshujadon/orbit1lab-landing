"use client";

import Link from "next/link";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line pb-10">
      <div className="container-site pt-14 md:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/logos/concept-orbit/icon.svg"
                alt="Orbit1Lab"
                width={32}
                height={32}
                className="h-8 w-8 rounded-[10px]"
              />
              <span className="text-[14px] font-display font-semibold tracking-tight text-main">
                Orbit<span className="text-[var(--accent)]">1</span>Lab
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              AI-powered software for startups and growing businesses.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint mb-4">
              Navigate
            </p>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-main/75 hover:text-main transition-colors duration-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint mb-4">
              Contact
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:connect@orbit1lab.com"
                  className="text-main/75 hover:text-main transition-colors"
                >
                  connect@orbit1lab.com
                </a>
              </li>
              <li className="text-muted">Pune, Maharashtra, India</li>
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="overflow-hidden select-none pointer-events-none border-t border-line pt-8 pb-2">
          <p className="font-display font-bold text-[14vw] md:text-[9rem] leading-none tracking-[-0.06em] text-main/[0.05] text-center">
            ORBIT1LAB
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 pt-6">
          <p className="text-xs text-faint">© {new Date().getFullYear()} Orbit1Lab</p>
          <p className="text-xs text-faint">Built with care in Pune</p>
        </div>
      </div>
    </footer>
  );
}
