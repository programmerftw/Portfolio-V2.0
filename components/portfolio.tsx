"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { profile, projects } from "@/lib/portfolio";
import { initStoryLine } from "@/lib/story/line";
import { PORTRAIT, PORTRAIT_H, PORTRAIT_W } from "@/lib/story/portrait";
import { CodingIllustration } from "@/components/coding-illustration";
import { ProjectSketch } from "@/components/project-sketch";
import { StoryEyes } from "@/components/story-eyes";
import { StoryTheme } from "@/components/story-theme";
import { NotebookPile } from "@/components/notebook-pile";

const featured = projects.filter((project) => project.featured);
// The continuous line circles the first row, even while the selection is being edited.
const highlights = featured.length
  ? [
      ...featured.filter((project) => project.id === "llm-breakdown"),
      ...featured.filter((project) => project.id !== "llm-breakdown"),
    ]
  : projects.slice(0, 3);

export function Portfolio() {
  useEffect(() => initStoryLine(), []);
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <StoryTheme />
      <div className="page" id="page">
        <svg id="line" aria-hidden="true" focusable="false" />
        <div id="tip" aria-hidden="true">
          <span>
            <svg viewBox="0 0 68 54" fill="none">
              <path
                d="M7 11C22 8 42 9 58 10C62 10 63 13 62 18L58 38C42 41 21 39 5 38L7 11Z"
                fill="var(--tip)"
                stroke="var(--paper)"
                strokeWidth="1"
              />
              <path
                d="M23 20L17 25L23 29M44 20L50 25L44 29M36 17L30 32"
                stroke="var(--paper)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 38L1 43C18 47 45 47 61 42L58 38"
                fill="var(--tip)"
                stroke="var(--paper)"
                strokeWidth="1"
              />
            </svg>
          </span>
        </div>
        <header className="hello" id="hello">
          <div
            className="hello-portrait"
            id="a-portrait"
            role="img"
            aria-label="A hand-drawn portrait of Ujjwal with glasses"
          >
            <svg
              className="portrait-still"
              viewBox={`0 0 ${PORTRAIT_W} ${PORTRAIT_H}`}
              aria-hidden="true"
            >
              {PORTRAIT.map((path, index) => (
                <path d={path} key={index} />
              ))}
            </svg>
          </div>
          <div className="hello-copy">
            <div className="hello-eyes" id="a-word">
              <StoryEyes />
            </div>
            <div className="hello-text">
              <h1 className="lead" id="a-lead">
                Hi, I’m Ujjwal.
              </h1>
              <p>
                I live in New Delhi. I like building software and figuring out
                how things work.
              </p>
              <p className="aside">
                By day I’m a Lead Associate at{" "}
                <Link href="/about#experience">Genpact</Link>. On the side, I
                explore AI & machine learning.
              </p>
              <div className="hello-actions">
                <a className="explore" href="#things">
                  <span>
                    Explore my work
                    <svg viewBox="0 0 150 9" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 6Q53 0 148 4M140 5Q112 5 88 8" pathLength="1" />
                    </svg>
                  </span>
                  <svg viewBox="0 0 28 24" aria-hidden="true">
                    <path d="M2 4Q22 1 20 21M12 14l8 8 6-10" />
                  </svg>
                </a>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                  Résumé
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3 15 15 3M4 3h11v11" />
                  </svg>
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </header>
        <main id="content">
          <section
            className="bread"
            id="building"
            aria-labelledby="building-title"
          >
            <div className="bread-art" id="a-art">
              <CodingIllustration />
            </div>
            <div className="bread-copy">
              <h2 className="section-title" id="building-title">
                I build for the web and{" "}
                <span className="nowrap" id="a-phrase">
                  keep learning
                </span>
              </h2>
              <p>
                Sometimes it’s a useful little app. Sometimes it’s an experiment
                with AI. I write down what I learn along the way.
              </p>
              <div className="btns">
                <Link className="btn" href="/projects">
                  Projects
                </Link>
                <Link className="btn" href="/blog">
                  My writing
                </Link>
              </div>
            </div>
          </section>
          <section
            className="things"
            id="things"
            aria-labelledby="things-title"
          >
            <h2 className="section-title" id="things-title">
              Some things I made
            </h2>
            <ul className="rows" id="a-rows">
              {highlights.map((project, index) => (
                <li key={project.id}>
                  <Link href={`/projects#${project.id}`}>
                    <span className="r-name">
                      {index === 0 ? (
                        <span id="a-circle">{project.title}</span>
                      ) : (
                        project.title
                      )}
                    </span>
                    <span className="r-desc">
                      {project.subtitle}
                      {project.note && (
                        <span className="r-note">{project.note}</span>
                      )}
                    </span>
                    <span className="r-arrow" aria-hidden="true">
                      ↗
                    </span>
                    <span className="r-preview" aria-hidden="true">
                      <ProjectSketch visual={project.visual} />
                      <span>{project.tags.join(" · ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="tally" id="a-tally" aria-hidden="true" />
            <p className="tally-note">
              A few highlights. Plenty more projects, experiments, and lessons
              along the way.
              <Link href="/projects">See them all →</Link>
            </p>
          </section>
          <section
            className="photos"
            id="notebook"
            aria-labelledby="photos-title"
          >
            <div className="photos-head">
              <h2 className="section-title" id="photos-title">
                Through my lens...
              </h2>
              <p className="photos-hint">
                <span className="fine">
                  Drag them around, or click one for a closer look.
                </span>
                <span className="coarse">
                  Tap one for a closer look, then swipe.
                </span>
              </p>
            </div>
            <NotebookPile />
          </section>
          <section className="hi" id="hi" aria-labelledby="hi-title">
            <Image
              className="hi-me"
              id="a-me"
              src="/images/ujjwal-profile.webp"
              width={336}
              height={336}
              sizes="112px"
              alt="Ujjwal smiling by a fountain"
            />
            <h2 className="section-title" id="hi-title">
              Say hi<span className="sr-only">: contact links</span>
            </h2>
            <p className="hi-note">
              An idea, a project, or just a good conversation.
            </p>
            <div className="hi-links" id="a-links">
              <a className="btn" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a
                className="btn"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn"
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
              <a
                className="btn"
                href={profile.substack}
                target="_blank"
                rel="noopener noreferrer"
              >
                Substack
              </a>
              <a
                className="btn"
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hashnode
              </a>
            </div>
            <div className="hi-end" id="a-end" />
            <footer className="story-footer">
              <Link href="/about">A little more about me</Link>
              <span aria-hidden="true">·</span>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé ↗
              </a>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} Ujjwal Balaji</span>
            </footer>
          </section>
        </main>
      </div>
    </>
  );
}
