import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoryTheme } from "@/components/story-theme";
import { blogPosts, getBlogPost, formatBlogDate } from "@/lib/blog/posts";
import { profile } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return {
    title: `${post.title} · Ujjwal Balaji`,
    description: post.description,
    alternates: { canonical: post.url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt ?? undefined,
      authors: [profile.name],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const index = blogPosts.findIndex((entry) => entry.id === post.id);
  const next = blogPosts[index + 1];
  return (
    <>
      <StoryTheme />
      <div className="bk article">
        <nav className="bk-top">
          <Link className="bk-back" href="/blog">
            ← Blog
          </Link>
          <Link className="inner-nav-link" href="/">
            Home →
          </Link>
        </nav>
        <main className="post">
          <header className="post-head">
            <p className="bk-kicker">
              <time dateTime={post.publishedAt ?? undefined}>
                {formatBlogDate(post.publishedAt, true)}
              </time>
              <span aria-hidden="true"> · </span>
              {post.readingMinutes} min read
            </p>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-sub">{post.description}</p>
          </header>
          <article
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          <div className="post-source">
            <span>
              {post.excerptOnly
                ? `Continue this article on ${post.sourceName}.`
                : `Originally published on ${post.sourceName}.`}
            </span>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              {post.excerptOnly
                ? "Read the full article ↗"
                : "Read the original ↗"}
            </a>
          </div>
          <aside className="post-end">
            <Image
              src="/images/ujjwal-profile.webp"
              width={60}
              height={60}
              sizes="60px"
              alt="Ujjwal Balaji"
            />
            <div>
              <h2 className="post-end-lead">Thanks for reading.</h2>
              <p>
                I’m Ujjwal. I build things and write down what I learn along the
                way.
              </p>
              <div className="btns">
                <Link className="btn" href="/blog">
                  More writing →
                </Link>
                <a
                  className="btn"
                  href={profile.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hashnode ↗
                </a>
              </div>
            </div>
          </aside>
          {next && (
            <nav className="post-next" aria-label="More articles">
              <span>Keep reading</span>
              <Link href={`/blog/${next.slug}`}>{next.title} →</Link>
            </nav>
          )}
        </main>
      </div>
    </>
  );
}
