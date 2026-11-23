import { SCRIBBLE } from "@/lib/story/scribble";

export function StoryUnderline({ children }: { children: React.ReactNode }) {
  return (
    <span className="bk-under">
      {children}
      <svg
        viewBox="0 -8 307 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={SCRIBBLE} pathLength="1" />
      </svg>
    </span>
  );
}
