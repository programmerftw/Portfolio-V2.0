"use client";

import { Fragment, useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/lib/portfolio";
import { StoryUnderline } from "@/components/story-underline";

type Entry = { id: string; category: ProjectCategory; content: ReactNode };
const categories = ["All", "AI & ML", "Web development", "Bots"] as const;

export function ProjectList({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const visible = entries.filter(
    ({ category }) => filter === "All" || category === filter,
  );

  return (
    <>
      <div className="pj-filters" role="group" aria-label="Filter projects">
        {categories.map((category, index) => {
          const active = filter === category;
          const label = category === "Web development" ? "Web" : category;
          return (
            <Fragment key={category}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
              >
                {active ? <StoryUnderline>{label}</StoryUnderline> : label}
              </button>
            </Fragment>
          );
        })}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <ul className="pj-list">
        {visible.map(({ id, content }) => (
          <li key={id} id={id}>{content}</li>
        ))}
      </ul>
    </>
  );
}
