import Link from "next/link";
import { StoryEyes } from "@/components/story-eyes";
import { StoryTheme } from "@/components/story-theme";

export default function NotFound() {
  return (
    <main className="missing-page">
      <StoryTheme />
      <h1>
        <span className="sr-only">404 — Page not found</span>
        <span aria-hidden="true">4<StoryEyes />4</span>
      </h1>
      <p>I can’t find that page.</p>
      <Link className="btn" href="/">← Back home</Link>
    </main>
  );
}
