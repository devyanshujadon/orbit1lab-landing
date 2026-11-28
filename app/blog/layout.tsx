import Link from "next/link";
import { BrandLockup } from "../components/BrandMark";
import ThemeToggle from "../components/ThemeToggle";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandLockup />
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/blog" className="text-main hover:text-[var(--accent)]">
              Blog
            </Link>
            <Link href="/#process" className="hidden text-main hover:text-[var(--accent)] sm:inline">
              Process
            </Link>
            <Link href="mailto:connect@orbit1lab.com" className="hidden text-main hover:text-[var(--accent)] sm:inline">
              Email
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-line">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Orbit1Lab</p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-main">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-main">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-main">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
