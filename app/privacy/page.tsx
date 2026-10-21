import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "../components/BrandMark";

export const metadata: Metadata = {
  title: "Privacy — Orbit1Lab",
  description: "How Orbit1Lab handles your information.",
};

const points = [
  {
    h: "What we collect",
    b: "Only the details you choose to share through our contact form or email — typically your name, email, company, and project notes.",
  },
  {
    h: "How we use it",
    b: "To respond to your enquiry, scope potential work, and communicate about a project. We do not sell or share your data with third parties for marketing.",
  },
  {
    h: "Storage",
    b: "Correspondence is kept in our email and project tools for as long as needed to deliver and support the work, then removed on request.",
  },
  {
    h: "Cookies and analytics",
    b: "This site does not run advertising trackers. Any usage analytics are privacy-respecting and do not identify individuals.",
  },
  {
    h: "Your rights",
    b: "You can request access to, correction of, or deletion of your data at any time by emailing connect@orbit1lab.com.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="pb-20">
      <header className="border-b border-line">
        <div className="container-site flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandLockup />
          </Link>
          <Link href="/" className="text-sm font-medium text-muted hover:text-main">
            Back home
          </Link>
        </div>
      </header>
      <div className="container-site max-w-3xl pt-14 md:pt-20">
        <p className="eyebrow mb-5">Legal</p>
        <h1 className="display-lg mb-4 text-main">Privacy policy</h1>
        <p className="lead mb-12">
          Orbit1Lab is a software studio based in Pune, India. This page
          explains what we do with your information. Last updated{" "}
          {new Date().getFullYear()}.
        </p>
        <div className="space-y-8">
          {points.map((p) => (
            <section key={p.h}>
              <h2 className="mb-2 text-lg font-semibold tracking-tight text-main">
                {p.h}
              </h2>
              <p className="text-muted">{p.b}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-line pt-6 text-sm text-faint">
          Questions? Email{" "}
          <a href="mailto:connect@orbit1lab.com" className="link-accent">
            connect@orbit1lab.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
