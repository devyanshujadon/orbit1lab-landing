"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  onContactClick: () => void;
}

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onContactClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled || isMenuOpen
            ? "bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] border-b border-line backdrop-blur-md"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-site flex h-14 md:h-16 items-center justify-between gap-4">
          <Link href="#" className="flex items-center gap-2.5" onClick={closeMenu}>
            <img
              src="/logos/concept-orbit/icon.svg"
              alt="Orbit1Lab"
              width={28}
              height={28}
              className="h-7 w-7 rounded-[8px]"
            />
            <span className="text-[14px] font-display font-semibold tracking-tight text-main">
              Orbit<span className="text-[var(--accent)]">1</span>Lab
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-[13px] font-medium text-muted hover:text-main transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              onClick={onContactClick}
              className="hidden sm:inline-flex btn-primary !h-9 !px-4 !text-[13px]"
            >
              Book a call
            </button>

            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="lg:hidden relative h-9 w-9 rounded-lg border border-line flex items-center justify-center"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <span
                className={`absolute h-[1.5px] w-4 bg-[var(--text)] rounded-full transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMenuOpen ? "rotate-45" : "-translate-y-[3.5px]"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 bg-[var(--text)] rounded-full transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 bg-[var(--text)] rounded-full transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMenuOpen ? "-rotate-45" : "translate-y-[3.5px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[55] lg:hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "color-mix(in srgb, var(--bg) 96%, transparent)",
        }}
      >
        <div className="container-site pt-24 pb-10 flex flex-col h-full">
          <nav className="flex flex-col">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`py-4 text-[2rem] font-display font-semibold tracking-tight text-main border-b border-line transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: isMenuOpen ? `${80 + i * 50}ms` : "0ms" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <button
              onClick={() => {
                onContactClick();
                closeMenu();
              }}
              className="w-full btn-primary"
            >
              Book a discovery call
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
