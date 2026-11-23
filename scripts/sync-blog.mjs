import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { fetchFeed, mergePosts } from "../lib/blog/feed.mjs";

const directory = new URL("../content/blog/", import.meta.url);
const postsFile = new URL("posts.json", directory);
const allowFailure = process.argv.includes("--allow-failure");

async function main() {
  const { sources } = JSON.parse(
    await readFile(new URL("feeds.json", directory), "utf8"),
  );
  let archive = { version: 1, posts: [], sources: {} };
  try {
    archive = JSON.parse(await readFile(postsFile, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (!Array.isArray(archive.posts))
    throw new Error("Blog archive is invalid; refusing to overwrite it.");
  const results = await Promise.allSettled(
    sources.map((source) => fetchFeed(source)),
  );
  const incoming = [];
  const checked = { ...archive.sources };
  let successes = 0;
  results.forEach((result, index) => {
    const source = sources[index];
    if (result.status === "fulfilled") {
      incoming.push(...result.value);
      successes++;
      checked[source.id] = {
        url: source.url,
        checkedAt: new Date().toISOString(),
        entries: result.value.length,
      };
      console.log(
        `${source.publication}: fetched ${result.value.length} posts.`,
      );
    } else {
      console.warn(
        `${source.publication}: ${result.reason.message}. Keeping archived posts.`,
      );
    }
  });
  if (!successes) {
    console.warn(
      `RSS refresh unavailable. ${archive.posts.length} archived posts remain available.`,
    );
    if (!allowFailure || !archive.posts.length) process.exitCode = 1;
    return;
  }
  const posts = mergePosts(archive.posts, incoming);
  const output = {
    version: 1,
    updatedAt: new Date().toISOString(),
    sources: checked,
    posts,
  };
  await mkdir(directory, { recursive: true });
  const temporary = `${fileURLToPath(postsFile)}.${process.pid}.tmp`;
  await writeFile(temporary, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  await rename(temporary, postsFile);
  console.log(
    `Blog archive updated: ${posts.length} posts available on /blog.`,
  );
  if (successes < sources.length && !allowFailure) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
