import type { Metadata } from "next";
import Link from "next/link";
import { StoryUnderline } from "@/components/story-underline";
import { StoryTheme } from "@/components/story-theme";
import { blogPosts, formatBlogDate } from "@/lib/blog/posts";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Blog · Ujjwal Balaji",
  description:
    "A few things I've written about building software, AI, and the systems behind it.",
};

export default function BlogPage() {
  return (
    <>
      <StoryTheme />
      <div className="bk list">
        <nav className="bk-top">
          <Link className="bk-back" href="/">
            ← Home
          </Link>
          <Link className="inner-nav-link" href="/projects">
            Projects →
          </Link>
        </nav>
        <header className="bk-head">
          <h1 className="bk-title">
            <StoryUnderline>Blog</StoryUnderline>
          </h1>
          <p className="bk-intro">
            A few things I wrote. Notes on AI, software, and how things work.
          </p>
        </header>
        <main>
          {blogPosts.length ? (
            <ul className="bl-list">
              {blogPosts.map((post) => (
                <li key={post.id}>
                  <Link href={`/blog/${post.slug}`}>
                    <time
                      className="bl-date"
                      dateTime={post.publishedAt ?? undefined}
                    >
                      {formatBlogDate(post.publishedAt)}
                    </time>
                    <h2 className="bl-title">{post.title}</h2>
                    <p className="bl-desc">{post.description}</p>
                    <span className="bl-meta">
                      {post.readingMinutes} min read{" "}
                      <span aria-hidden="true">·</span> {post.publication}
                    </span>
                    <span className="bl-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="bk-intro">
              New writing is on its way.{" "}
              <a href={profile.blog} target="_blank" rel="noopener noreferrer">
                Find me on Hashnode ↗
              </a>
            </p>
          )}
        </main>
        <footer className="inner-footer">
          <Link href="/">← Back to my corner of the internet</Link>
        </footer>
      </div>
    </>
  );
}
