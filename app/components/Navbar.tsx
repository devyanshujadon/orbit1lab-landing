"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { BrandLockup } from "./BrandMark";

interface NavbarProps {
  onContactClick: () => void;
}

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar({ onContactClick }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-page transition-[border-color] duration-300 border-b ${
          scrolled || open ? "border-line" : "border-transparent"
        }`}
      >
        <div className="container-site flex h-[4.25rem] items-center justify-between gap-4">
          <Link href="#" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <BrandLockup />
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-main transition-colors hover:text-[var(--accent)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={onContactClick}
              className="hidden sm:inline-flex btn btn-primary !text-sm"
            >
              Book a call
            </button>
            <button
              type="button"
              className="md:hidden relative h-[2.625rem] w-[2.625rem] border border-line"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-[var(--text)] transition ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-[var(--text)] transition ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-page pt-24 md:hidden">
          <div className="container-site flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-2xl tracking-tight text-main"
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                onContactClick();
                setOpen(false);
              }}
              className="btn btn-primary mt-8 w-full"
            >
              Book a call
            </button>
          </div>
        </div>
      )}
    </>
  );
}
