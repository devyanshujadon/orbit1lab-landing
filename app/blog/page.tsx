import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts, readingMinutes } from "../lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from Orbit1Lab on MVPs, AI features worth shipping, code ownership, and how a software studio in Pune runs a build.",
};

export default function BlogIndexPage() {
  const ordered = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <main className="pb-20">
      <div className="container-site max-w-3xl pt-14 md:pt-20">
        <p className="eyebrow mb-5">Blog</p>
        <h1 className="display-lg mb-4 text-main">Notes on shipping software</h1>
        <p className="lead mb-14">
          How Orbit1Lab scopes a first version, where AI belongs in a product, and what you should own when the work is done.
        </p>
        <ul className="divide-y divide-[var(--border)] border-y border-line">
          {ordered.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block py-7">
                <p className="mono mb-3 text-faint">
                  {formatDate(post.date)} · {readingMinutes(post)} min read
                </p>
                <h2 className="mb-2 text-2xl tracking-[-0.03em] text-main group-hover:text-[var(--accent)]">
                  {post.title}
                </h2>
                <p className="text-muted">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
