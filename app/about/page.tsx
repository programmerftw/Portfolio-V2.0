import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experiences, profile, stack } from "@/lib/portfolio";
import { StoryUnderline } from "@/components/story-underline";
import { StoryTheme } from "@/components/story-theme";

export const metadata: Metadata = {
  title: "About · Ujjwal Balaji",
  description:
    "My journey through full-stack development, AI, machine learning, and helping people build.",
};

export default function AboutPage() {
  return (
    <>
      <StoryTheme />
      <div className="bk list">
        <nav className="bk-top">
          <Link className="bk-back" href="/">
            ← Home
          </Link>
          <a
            className="inner-nav-link"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé ↗
          </a>
        </nav>
        <header className="bk-head">
          <h1 className="bk-title">
            <StoryUnderline>A little about me</StoryUnderline>
          </h1>
        </header>
        <main>
          <div className="about-introduction">
            <Image
              src="/images/ujjwal-profile.webp"
              width={180}
              height={180}
              alt="Ujjwal smiling by a fountain"
              sizes="(max-width: 600px) 100px, 150px"
            />
            <div>
              <p>
                I’m Ujjwal Balaji, a full-stack developer and AI/ML engineer
                based in New Delhi, India.
              </p>
              <p>
                I graduated from SRM University, in 2024 with a B.Tech
                in Computer Science, specializing in AI & Data Science. I’m
                happiest when I’m building something, learning something, or
                helping someone else do the same.
              </p>
            </div>
          </div>
          <section className="about-section" id="experience">
            <h2 className="section-title">The journey so far</h2>
            <ul className="about-timeline">
              {experiences.map((experience) => (
                <li key={experience.company}>
                  <span className="about-date">{experience.dates}</span>
                  <div>
                    <h3>
                      {experience.company}
                      {experience.current && (
                        <span className="now-label">Now</span>
                      )}
                    </h3>
                    <p className="about-role">
                      {experience.role} · {experience.location}
                    </p>
                    <p>{experience.summary}</p>
                    <p className="project-stack">
                      {experience.tags.join(" · ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="about-section">
            <h2 className="section-title">Better together</h2>
            <p>
              At SRM, I mentored a coding community of 250+ members at WeBytes,
              organizing tech talks and workshops. I also helped lead SRM BUILDS
              4.0, coordinating 150 on-ground hackers and bringing together 800+
              registrations.
            </p>
          </section>
          <section className="about-section">
            <h2 className="section-title">A few familiar tools</h2>
            <div className="about-tools">
              {stack.map((group) => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <p>{group.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="btns about-contact">
            <a className="btn" href={`mailto:${profile.email}`}>
              Say hello ↗
            </a>
            <Link className="btn" href="/projects">
              My projects →
            </Link>
          </div>
        </main>
        <footer className="inner-footer">
          <Link href="/">← Back to my corner of the internet</Link>
        </footer>
      </div>
    </>
  );
}
