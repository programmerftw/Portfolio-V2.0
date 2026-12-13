import Link from "next/link";
import { StoryTheme } from "@/components/story-theme";

const sections = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

type Page = (typeof sections)[number]["href"] | "article";

export function InnerNav({ page }: { page: Page }) {
  const article = page === "article";
  return (
    <nav className="bk-top" aria-label="Site">
      <Link className="bk-back" href={article ? "/blog" : "/"}>
        {article ? "← Blog" : "← Home"}
      </Link>
      <div className="inner-nav-links">
        {article && <Link href="/">Home</Link>}
        {sections.map(({ href, label }) =>
          href === page || (article && href === "/blog") ? null : (
            <Link key={href} href={href}>
              {label}
            </Link>
          ),
        )}
      </div>
      <StoryTheme />
    </nav>
  );
}
