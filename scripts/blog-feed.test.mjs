import test from "node:test";
import assert from "node:assert/strict";
import {
  createPost,
  parseFeed,
  sanitizeHtml,
  mergePosts,
  fetchFeed,
} from "../lib/blog/feed.mjs";
import { markdownToHtml } from "../lib/blog/markdown.mjs";

const source = {
  id: "hashnode-test",
  name: "Hashnode",
  publication: "Test publication",
  url: "https://example.hashnode.dev/rss.xml",
};
const rss = (items, next = "") =>
  `<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Test blog</title>${next ? `<atom:link rel="next" href="${next}"/>` : ""}${items}</channel></rss>`;
const item = (slug = "first-post", content = "<p>An article to read.</p>") =>
  `<item><title>My ${slug}</title><link>https://example.hashnode.dev/${slug}?utm_source=rss</link><pubDate>Tue, 24 Nov 2026 00:00:00 GMT</pubDate><description><![CDATA[An <strong>article</strong> to read.]]></description><content:encoded><![CDATA[${content}]]></content:encoded><category>AI</category><category>Python</category></item>`;

test("RSS imports content, dates, entities, tags, and canonical URLs", () => {
  const { posts } = parseFeed(
    rss(item("hello", "<h1>A heading</h1><p>Hello &amp; welcome.</p>")),
    source,
  );
  assert.equal(posts.length, 1);
  assert.equal(posts[0].url, "https://example.hashnode.dev/hello");
  assert.equal(posts[0].publishedAt, "2026-11-24T00:00:00.000Z");
  assert.equal(posts[0].description, "An article to read.");
  assert.deepEqual(posts[0].tags, ["AI", "Python"]);
  assert.match(posts[0].html, /<h2>A heading<\/h2>/);
  assert.match(posts[0].html, /Hello &amp; welcome/);
});

test("Atom imports relative links and next-page pagination", () => {
  const xml = `<feed xmlns="http://www.w3.org/2005/Atom"><title>Blog</title><link rel="next" href="/rss.xml?page=2"/><entry><title>A &amp; B</title><link rel="alternate" href="/my-post"/><published>2026-11-24T12:00:00Z</published><content type="html">&lt;p&gt;An Atom article.&lt;/p&gt;</content><category term="systems"/></entry></feed>`;
  const result = parseFeed(xml, source);
  assert.equal(result.posts[0].title, "A & B");
  assert.equal(result.posts[0].url, "https://example.hashnode.dev/my-post");
  assert.equal(result.posts[0].html, "<p>An Atom article.</p>");
  assert.equal(result.next, "https://example.hashnode.dev/rss.xml?page=2");
  assert.deepEqual(result.posts[0].tags, ["systems"]);
});

test("article HTML removes executable markup while retaining reading content", () => {
  const result = sanitizeHtml(
    `<script>alert(1)</script><iframe src="https://evil.test"></iframe><p onclick="bad()" style="display:none">Safe <strong>text</strong></p><a href="jav&#x61;script:alert(1)">Bad link</a><img src="data:text/html,bad" onerror="bad()"><img src="/diagram.png" onerror="bad()" alt="Diagram"><svg><script>bad()</script></svg>`,
    source.url,
  );
  assert.doesNotMatch(
    result,
    /script|iframe|onclick|onerror|style=|data:|<svg/,
  );
  assert.match(result, /<p>Safe <strong>text<\/strong><\/p>/);
  assert.match(result, /https:\/\/example.hashnode.dev\/diagram.png/);
  assert.match(result, /loading="lazy"/);
});

test("invalid documents and custom entity declarations are rejected", () => {
  assert.throws(
    () => parseFeed("<html><body>Not a feed</body></html>", source),
    /RSS or Atom/,
  );
  assert.throws(() => parseFeed("<rss><channel>", source), /Invalid feed XML/);
  assert.throws(
    () => parseFeed("<rss><channel></rss>", source),
    /Invalid feed XML: .*channel/,
  );
  assert.throws(
    () => parseFeed("<feed></feed><feed></feed>", source),
    /Invalid feed XML/,
  );
  assert.throws(
    () =>
      parseFeed(
        '<!DOCTYPE rss [<!ENTITY payload "x">]><rss><channel/></rss>',
        source,
      ),
    /entity declarations/,
  );
});

test("refresh preserves older entries, full articles, and stable slugs", () => {
  const old = createPost({
    title: "Original title",
    url: "/old",
    html: "<p>A longer full article that remains readable after the feed switches to excerpts.</p>",
    publishedAt: "2025-01-01",
    source,
  });
  const latest = createPost({
    title: "New title",
    url: "/new",
    html: "<p>Latest post.</p>",
    publishedAt: "2026-11-24",
    source,
  });
  const excerpt = createPost({
    title: "Edited title",
    url: "/old",
    html: "<p>Excerpt.</p>",
    excerptOnly: true,
    source,
  });
  const merged = mergePosts([old], [latest, excerpt]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].url, latest.url);
  assert.equal(merged[1].slug, old.slug);
  assert.equal(merged[1].html, old.html);
  assert.equal(merged[1].publishedAt, old.publishedAt);
});

test("same titles receive unique slugs without duplicate URLs", () => {
  const first = createPost({
    title: "A post",
    url: "/one",
    html: "<p>One.</p>",
    source,
  });
  const second = createPost({
    title: "A post",
    url: "/two",
    html: "<p>Two.</p>",
    source,
  });
  const posts = mergePosts([], [first, second, first]);
  assert.equal(posts.length, 2);
  assert.equal(new Set(posts.map((post) => post.slug)).size, 2);
});

test("a complete content update can shorten a previously archived article", () => {
  const old = createPost({
    title: "A post",
    url: "/updated",
    html: "<p>An older and substantially longer version of this article.</p>",
    source,
  });
  const updated = createPost({
    title: "A post",
    url: "/updated",
    html: "<p>The corrected version.</p>",
    source,
  });
  const [post] = mergePosts([old], [updated]);
  assert.equal(post.html, updated.html);
  assert.equal(post.excerptOnly, false);
});

test("fetch follows pagination and deduplicates repeated entries", async () => {
  const called = [];
  const fetchImpl = async (url) => {
    called.push(url);
    return new Response(
      url.includes("page=2")
        ? rss(item("second") + item("first"))
        : rss(item("first"), "/rss.xml?page=2"),
      { status: 200 },
    );
  };
  const posts = await fetchFeed(source, { fetchImpl });
  assert.equal(called.length, 2);
  assert.equal(posts.length, 2);
});

test("pagination overflow and failed requests do not become successful imports", async () => {
  await assert.rejects(
    fetchFeed(source, {
      fetchImpl: async () => new Response("", { status: 503 }),
    }),
    /HTTP 503/,
  );
  await assert.rejects(
    fetchFeed(source, {
      maxPages: 1,
      fetchImpl: async () => new Response(rss(item(), "/rss.xml?page=2")),
    }),
    /pagination exceeded/,
  );
});

test("local Markdown preserves code blocks and readable tables", () => {
  const markdown = `## A section\n\n| Name | Value |\n| --- | --- |\n| **Model** | 42 |\n\n\`\`\`python\nprint("<script> is code")\n\`\`\``;
  const html = sanitizeHtml(markdownToHtml(markdown), source.url);
  assert.match(html, /<table>/);
  assert.match(html, /<th>Name<\/th>/);
  assert.match(html, /<strong>Model<\/strong>/);
  assert.match(html, /class="language-python"/);
  assert.match(html, /&lt;script&gt; is code/);
});
