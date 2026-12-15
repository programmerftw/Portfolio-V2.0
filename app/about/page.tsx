import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experiences, profile, stack } from "@/lib/portfolio";
import { StoryUnderline } from "@/components/story-underline";
import { InnerNav } from "@/components/inner-nav";

export const metadata: Metadata = {
  title: "About · Ujjwal Balaji",
  description:
    "My journey through full-stack development, AI, machine learning, and helping people build.",
};

export default function AboutPage() {
  return (
    <>
      <div className="bk list">
        <InnerNav page="/about" />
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
                I’m Ujjwal Balaji, a Software Engineer focused on Applied AI and full-stack development
                based in New Delhi, India.
              </p>
              <p>
              I’m happiest when I’m building something, learning something, or helping someone else do the same. I enjoy turning ideas into practical solutions, exploring emerging technologies, and building intelligent applications that solve real-world problems.
              </p>
              <p>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                  Résumé ↗
                </a>
              </p>
            </div>
          </div>
          <section className="about-section" id="experience">
            <h2 className="section-title">The journey so far...</h2>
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
                    {experience.details.length > 0 && (
                      <ul className="project-notes about-notes">
                        {experience.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    )}
                    <p className="project-stack">
                      {experience.tags.join(" · ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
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
