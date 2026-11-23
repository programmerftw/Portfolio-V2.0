import type { Metadata } from "next";
import Link from "next/link";
import { projects, profile } from "@/lib/portfolio";
import { StoryUnderline } from "@/components/story-underline";
import { StoryTheme } from "@/components/story-theme";

export const metadata: Metadata = {
  title: "Projects · Ujjwal Balaji",
  description:
    "A few things I've built for the web, and a few experiments with machine learning.",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <>
      <StoryTheme />
      <div className="bk list">
        <nav className="bk-top">
          <Link className="bk-back" href="/">
            ← Home
          </Link>
          <div className="inner-nav-links">
            <Link className="inner-nav-link" href="/blog">
              Blog →
            </Link>
            <Link className="inner-nav-link" href="/about">
              About me ↗
            </Link>
          </div>
        </nav>
        <header className="bk-head">
          <h1 className="bk-title">
            <StoryUnderline>Projects</StoryUnderline>
          </h1>
          <p className="bk-intro">
            Some built to solve a problem. Some built to learn something new.
          </p>
        </header>
        <main>
          <ul className="pj-list">
            {sorted.map((project) => (
              <li key={project.id} id={project.id}>
                <time className="pj-date" dateTime={project.year}>
                  {project.year}
                </time>
                <div>
                  <h2 className="pj-title">{project.title}</h2>
                  <p className="pj-desc">{project.description}</p>
                  <ul className="project-notes">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <p className="project-stack">{project.tags.join(" · ")}</p>
                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit website ↗
                      </a>
                    )}
                    <a
                      href={project.sourceUrl ?? profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.sourceUrl ? "View source" : "GitHub profile"} ↗
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </main>
        <footer className="inner-footer">
          <Link href="/">← Back to my corner of the internet</Link>
        </footer>
      </div>
    </>
  );
}
