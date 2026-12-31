import type { Metadata } from "next";
import Link from "next/link";
import { projects, profile, type Project } from "@/lib/portfolio";
import { StoryUnderline } from "@/components/story-underline";
import { InnerNav } from "@/components/inner-nav";
import { ProjectSketch } from "@/components/project-sketch";
import { ProjectList } from "../../components/project-list";

export const metadata: Metadata = {
  title: "Projects · Ujjwal Balaji",
  description:
    "A few things I've built for the web, and a few experiments with machine learning.",
};

function ProjectEntry({ project }: { project: Project }) {
  return (
    <>
      <div className="pj-margin">
        <time className="pj-date" dateTime={project.year}>
          {project.year}
        </time>
        <ProjectSketch visual={project.visual} />
      </div>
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
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {project.liveLabel ?? "Open project"} ↗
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
    </>
  );
}

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <>
      <div className="bk list">
        <InnerNav page="/projects" />
        <header className="bk-head">
          <h1 className="bk-title">
            <StoryUnderline>Projects</StoryUnderline>
          </h1>
          <p className="bk-intro">
            Some built to solve a problem. Some built to learn something new.
          </p>
        </header>
        <main>
          <ProjectList
            entries={sorted.map((project) => ({
              id: project.id,
              category: project.category,
              content: <ProjectEntry project={project} />,
            }))}
          />
        </main>
        <footer className="inner-footer">
          <Link href="/">← Back to my corner of the internet</Link>
        </footer>
      </div>
    </>
  );
}
