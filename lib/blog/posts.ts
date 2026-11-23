import archive from "@/content/blog/posts.json";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  url: string;
  sourceId: string;
  sourceName: string;
  publication: string;
  publishedAt: string | null;
  description: string;
  html: string;
  excerptOnly?: boolean;
  readingMinutes: number;
  tags: string[];
};

export const blogPosts: BlogPost[] = [...archive.posts].sort(
  (a, b) =>
    (Date.parse(b.publishedAt ?? "") || 0) -
    (Date.parse(a.publishedAt ?? "") || 0),
);
export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
export const formatBlogDate = (date: string | null, long = false) =>
  date
    ? new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: long ? "long" : "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(date))
    : "Undated";
