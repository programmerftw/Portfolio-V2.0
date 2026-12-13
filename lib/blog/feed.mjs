import { createHash } from "node:crypto";
import { XMLParser } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";
import { parseFragment, serialize } from "parse5";
import { decodeHTML } from "entities";

const allowedTags = new Set([
  "p",
  "div",
  "span",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "a",
  "strong",
  "em",
  "b",
  "i",
  "s",
  "del",
  "u",
  "blockquote",
  "cite",
  "pre",
  "code",
  "kbd",
  "ul",
  "ol",
  "li",
  "hr",
  "br",
  "img",
  "figure",
  "figcaption",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "caption",
  "sup",
  "sub",
  "details",
  "summary",
]);
const discardTags = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "link",
  "meta",
  "template",
  "noscript",
]);

export function safeUrl(value, base, image = false) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(decodeHTML(value.trim()), base);
    if (
      !["http:", "https:", ...(image ? [] : ["mailto:"])].includes(url.protocol)
    )
      return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function textContent(node) {
  if (node.nodeName === "#text") return node.value;
  if (discardTags.has(node.tagName)) return "";
  return (node.childNodes ?? []).map(textContent).join(" ");
}

export function htmlToText(html) {
  return textContent(parseFragment(String(html ?? "")))
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeHtml(html, baseUrl) {
  const tree = parseFragment(String(html ?? ""));
  function clean(parent) {
    const children = [];
    for (const node of parent.childNodes ?? []) {
      if (node.nodeName === "#text") {
        node.parentNode = parent;
        children.push(node);
        continue;
      }
      if (
        !node.tagName ||
        discardTags.has(node.tagName) ||
        node.namespaceURI !== "http://www.w3.org/1999/xhtml"
      )
        continue;
      clean(node);
      if (node.tagName === "h1") {
        node.tagName = "h2";
        node.nodeName = "h2";
      }
      if (!allowedTags.has(node.tagName)) {
        for (const child of node.childNodes ?? []) {
          child.parentNode = parent;
          children.push(child);
        }
        continue;
      }
      const attrs = new Map(
        (node.attrs ?? []).map(({ name, value }) => [name, value]),
      );
      node.attrs = [];
      const add = (name, value) =>
        node.attrs.push({ name, value: String(value) });
      if (node.tagName === "a") {
        const href = safeUrl(attrs.get("href"), baseUrl);
        if (href) {
          add("href", href);
          add("rel", "noopener noreferrer");
        }
        if (attrs.get("title")) add("title", attrs.get("title"));
      }
      if (node.tagName === "img") {
        const src = safeUrl(attrs.get("src"), baseUrl, true);
        if (!src) continue;
        add("src", src);
        add("alt", attrs.get("alt") ?? "");
        add("loading", "lazy");
        add("decoding", "async");
      }
      if (
        node.tagName === "code" &&
        /^language-[\w+-]+$/.test(attrs.get("class") ?? "")
      )
        add("class", attrs.get("class"));
      if (["td", "th"].includes(node.tagName)) {
        for (const attr of ["colspan", "rowspan"])
          if (/^[1-9]\d?$/.test(attrs.get(attr) ?? ""))
            add(attr, attrs.get(attr));
      }
      if (node.tagName === "ol" && /^\d{1,4}$/.test(attrs.get("start") ?? ""))
        add("start", attrs.get("start"));
      node.parentNode = parent;
      children.push(node);
    }
    parent.childNodes = children;
  }
  clean(tree);
  return serialize(tree);
}

export function canonicalUrl(value, base) {
  const safe = safeUrl(value, base, true);
  if (!safe) return null;
  const url = new URL(safe);
  url.hash = "";
  for (const key of [...url.searchParams.keys()])
    if (/^utm_|^(ref|source|fbclid|gclid)$/i.test(key))
      url.searchParams.delete(key);
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
}

export function slugify(title) {
  return (
    title
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 100)
      .replace(/-$/, "") || "post"
  );
}

export function createPost({
  title,
  url,
  html,
  description,
  publishedAt,
  tags = [],
  source,
  excerptOnly = false,
}) {
  const cleanTitle = htmlToText(title);
  const canonical = canonicalUrl(url, source.url);
  if (!cleanTitle || !canonical) return null;
  const safeHtml = sanitizeHtml(html, canonical);
  const plain = htmlToText(safeHtml);
  const excerpt = htmlToText(description || plain);
  const shortened =
    excerpt.length > 240
      ? `${excerpt.slice(0, 237).replace(/\s+\S*$/, "")}…`
      : excerpt;
  const timestamp = publishedAt ? Date.parse(publishedAt) : NaN;
  return {
    id: createHash("sha256").update(canonical).digest("hex").slice(0, 16),
    slug: slugify(cleanTitle),
    title: cleanTitle,
    url: canonical,
    sourceId: source.id,
    sourceName: source.name,
    publication: source.publication,
    publishedAt: Number.isFinite(timestamp)
      ? new Date(timestamp).toISOString()
      : null,
    description: shortened,
    html: safeHtml,
    excerptOnly,
    readingMinutes: Math.max(
      1,
      Math.ceil(plain.split(/\s+/).filter(Boolean).length / 220),
    ),
    tags: [
      ...new Set(tags.map((tag) => htmlToText(tag)).filter(Boolean)),
    ].slice(0, 20),
  };
}

const asArray = (value) =>
  value == null ? [] : Array.isArray(value) ? value : [value];
const valueText = (value) =>
  typeof value === "string"
    ? value
    : typeof value === "number"
      ? String(value)
      : (value?.["#text"] ?? "");

export function parseFeed(xml, source, responseUrl = source.url) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml))
    throw new Error("Feed contains unsupported entity declarations.");
  try {
    SyntaxValidator.validate(xml, { multipleRoots: false });
  } catch (error) {
    if (error.name !== "ValidationError") throw error;
    throw new Error(`Invalid feed XML: ${error.message}`, { cause: error });
  }
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    parseTagValue: false,
    trimValues: true,
  });
  const parsed = parser.parse(xml);
  const channel = parsed.rss?.channel ?? parsed.feed;
  if (!channel) throw new Error("The URL did not return an RSS or Atom feed.");
  const atom = Boolean(parsed.feed);
  const entries = asArray(atom ? channel.entry : channel.item);
  const posts = [];
  for (const entry of entries) {
    const links = asArray(entry.link);
    const link = atom
      ? links.find((link) => !link["@_rel"] || link["@_rel"] === "alternate")?.[
          "@_href"
        ]
      : valueText(entry.link) || valueText(entry.guid);
    const fullContent =
      valueText(entry["content:encoded"]) || valueText(entry.content);
    const content =
      fullContent || valueText(entry.description) || valueText(entry.summary);
    const post = createPost({
      title: valueText(entry.title),
      url: safeUrl(link, responseUrl, true),
      html: content,
      description: valueText(entry.description) || valueText(entry.summary),
      publishedAt:
        valueText(entry.pubDate) ||
        valueText(entry.published) ||
        valueText(entry["dc:date"]) ||
        valueText(entry.updated),
      tags: asArray(entry.category).map(
        (category) => valueText(category) || category?.["@_term"] || "",
      ),
      source,
      excerptOnly: !fullContent,
    });
    if (post) posts.push(post);
  }
  const nextLink = [
    ...asArray(channel["atom:link"]),
    ...asArray(channel.link),
  ].find((link) => link?.["@_rel"] === "next");
  const next = safeUrl(nextLink?.["@_href"], responseUrl, true);
  return {
    posts,
    next:
      next && new URL(next).origin === new URL(responseUrl).origin
        ? next
        : null,
  };
}

export function mergePosts(existing, incoming) {
  const posts = new Map(existing.map((post) => [post.id, { ...post }]));
  for (const post of incoming) {
    const old = posts.get(post.id);
    if (!old) {
      posts.set(post.id, { ...post });
      continue;
    }
    // A description-only entry must not replace an archived full article.
    const preserveFull = post.excerptOnly && !old.excerptOnly;
    const html = preserveFull ? old.html : post.html;
    posts.set(post.id, {
      ...old,
      ...post,
      html,
      excerptOnly: preserveFull ? false : Boolean(post.excerptOnly),
      slug: old.slug,
      publishedAt: post.publishedAt ?? old.publishedAt,
      readingMinutes: Math.max(
        1,
        Math.ceil(htmlToText(html).split(/\s+/).filter(Boolean).length / 220),
      ),
    });
  }
  const result = [...posts.values()].sort(
    (a, b) =>
      (Date.parse(b.publishedAt ?? "") || 0) -
        (Date.parse(a.publishedAt ?? "") || 0) ||
      a.title.localeCompare(b.title),
  );
  const used = new Set();
  for (const post of result) {
    if (used.has(post.slug)) post.slug = `${post.slug}-${post.id.slice(0, 6)}`;
    used.add(post.slug);
  }
  return result;
}

export async function fetchFeed(
  source,
  { fetchImpl = fetch, maxPages = 20, timeoutMs = 10000 } = {},
) {
  const posts = [];
  const seen = new Set();
  let url = source.url;
  for (let page = 0; url && page < maxPages; page++) {
    if (seen.has(url)) break;
    seen.add(url);
    const response = await fetchImpl(url, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        Accept:
          "application/rss+xml, application/atom+xml, application/xml, text/xml",
        "User-Agent": "UjjwalPortfolioRSS/1.0",
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
    if (Number(response.headers.get("content-length")) > 5_000_000)
      throw new Error("Feed exceeds 5 MB.");
    const xml = await response.text();
    if (Buffer.byteLength(xml) > 5_000_000)
      throw new Error("Feed exceeds 5 MB.");
    const parsed = parseFeed(xml, source, response.url || url);
    posts.push(...parsed.posts);
    url = parsed.next;
  }
  if (url && !seen.has(url))
    throw new Error(`Feed pagination exceeded ${maxPages} pages.`);
  return mergePosts([], posts);
}
