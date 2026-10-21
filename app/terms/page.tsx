import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "../components/BrandMark";

export const metadata: Metadata = {
  title: "Terms — Orbit1Lab",
  description: "Terms of service for Orbit1Lab engagements.",
};

const points = [
  {
    h: "Engagements",
    b: "Work is scoped and agreed in writing before it begins. Scope changes are confirmed before any new work starts, so timelines and fees stay predictable.",
  },
  {
    h: "Code ownership",
    b: "On paid project work, source code, repositories, and relevant credentials transfer to you. You own what we build for you.",
  },
  {
    h: "Pricing and payment",
    b: "Quotes are in USD unless agreed otherwise. Projects are typically invoiced by milestone. Retainers are billed monthly in advance.",
  },
  {
    h: "Confidentiality",
    b: "We keep your product information, data, and plans confidential and are happy to sign a mutual NDA before detailed discussions.",
  },
  {
    h: "Warranties",
    b: "We deliver work to an agreed specification. Services are provided as-is for ongoing infrastructure and third-party platforms we do not control.",
  },
];

export default function TermsPage() {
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
        <h1 className="display-lg mb-4 text-main">Terms of service</h1>
        <p className="lead mb-12">
          These terms cover engagements with Orbit1Lab. Last updated{" "}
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
