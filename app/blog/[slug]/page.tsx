import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts, readingMinutes, SITE_URL } from "../../lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      publishedTime: post.date,
    },
  };
}

function jsonLd(post: NonNullable<ReturnType<typeof getPost>>) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en",
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: {
      "@type": "Organization",
      name: "Orbit1Lab",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Orbit1Lab",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
  }).replace(/</g, "\\u003c");
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.related.map((relatedSlug) => getPost(relatedSlug)).filter((item) => item != null);

  return (
    <main className="pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(post) }} />
      <article className="container-site max-w-3xl pt-14 md:pt-20">
        <p className="mono mb-5 text-faint">
          <Link href="/blog" className="hover:text-main">
            Blog
          </Link>
          <span aria-hidden="true"> · </span>
          {formatDate(post.date)}
          <span aria-hidden="true"> · </span>
          {readingMinutes(post)} min read
        </p>
        <h1 className="display-lg mb-6 text-main">{post.title}</h1>
        <p className="lead mb-12">{post.description}</p>
        <div className="space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-2xl tracking-[-0.03em] text-main">{section.heading}</h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[1.0625rem] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.points && (
                <ul className="mt-4 space-y-3 border-l border-line pl-5">
                  {section.points.map((point) => (
                    <li key={point} className="text-[1.0625rem] leading-relaxed text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-line pt-6 text-muted">
          A first conversation is 30 minutes. Email{" "}
          <a href="mailto:connect@orbit1lab.com" className="link-accent">
            connect@orbit1lab.com
          </a>
          .
        </p>
      </article>
      {related.length > 0 && (
        <aside className="container-site max-w-3xl pt-14">
          <p className="eyebrow mb-5">More notes</p>
          <ul className="divide-y divide-[var(--border)] border-y border-line">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="group block py-5">
                  <p className="text-main group-hover:text-[var(--accent)]">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </main>
  );
}
