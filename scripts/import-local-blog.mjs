import { readdir, readFile, writeFile, rename, mkdir } from "node:fs/promises";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { createPost, mergePosts } from "../lib/blog/feed.mjs";
import { markdownToHtml } from "../lib/blog/markdown.mjs";

const directory = new URL("../content/blog/", import.meta.url);
const postsFile = new URL("posts.json", directory);

async function main() {
  const input = resolve(
    process.argv[2] ?? "../portfolio-v2/src/features/blogs/content",
  );
  const { sources } = JSON.parse(
    await readFile(new URL("feeds.json", directory), "utf8"),
  );
  let archive = { version: 1, posts: [], sources: {} };
  try {
    archive = JSON.parse(await readFile(postsFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const imported = [];
  for (const filename of await readdir(input)) {
    if (!/\.mdx?$/.test(filename)) continue;
    const raw = await readFile(join(input, filename), "utf8");
    const { data, content } = matter(raw);
    if (data.author && data.author !== "Ujjwal Balaji") continue;
    const url =
      /Originally published on \[Hashnode\]\((https:\/\/[^\s)]+)\)/.exec(
        content,
      )?.[1];
    const source =
      url &&
      sources.find(
        (item) => new URL(item.url).hostname === new URL(url).hostname,
      );
    if (!source) {
      console.warn(`Skipped ${filename}: no configured Hashnode source.`);
      continue;
    }
    const markdown = content.replace(
      /^\*Originally published on \[Hashnode\]\([^\n]+\)\.\*\s*$/m,
      "",
    );
    const post = createPost({
      title: data.title,
      description: data.summary ?? data.description,
      publishedAt: data.publishedAt ?? data.date,
      tags: data.tags ?? [],
      url,
      html: markdownToHtml(markdown),
      source,
    });
    if (post) imported.push(post);
  }
  if (!imported.length)
    throw new Error(
      "No matching Hashnode articles found; existing archive was not changed.",
    );
  const posts = mergePosts(archive.posts, imported);
  const output = {
    ...archive,
    version: 1,
    updatedAt: new Date().toISOString(),
    posts,
  };
  await mkdir(directory, { recursive: true });
  const temporary = `${fileURLToPath(postsFile)}.${process.pid}.tmp`;
  await writeFile(temporary, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  await rename(temporary, postsFile);
  console.log(
    `Imported ${imported.length} local Hashnode articles. ${posts.length} posts are available on /blog.`,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
