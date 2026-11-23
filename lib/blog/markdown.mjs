import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { toHtml } from "hast-util-to-html";

const processor = unified()
  .use(remarkParse)
  .use(remarkRehype, { allowDangerousHtml: true });
const cells = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, "|"));
const renderInline = (markdown) =>
  toHtml(processor.runSync(processor.parse(markdown)), {
    allowDangerousHtml: true,
  }).replace(/^<p>|<\/p>$/g, "");

// Preserve the pipe tables in the existing Markdown archive, outside code fences.
function withTables(markdown) {
  const lines = markdown.split("\n");
  const output = [];
  let fence = null;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const marker = /^\s{0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker[0];
      else if (marker[0] === fence) fence = null;
      output.push(line);
      continue;
    }
    const separator = lines[index + 1];
    const isTable =
      !fence &&
      line.includes("|") &&
      separator?.includes("|") &&
      cells(separator).every((cell) => /^:?-{3,}:?$/.test(cell));
    if (!isTable) {
      output.push(line);
      continue;
    }
    const headers = cells(line);
    const rows = [];
    index += 2;
    while (
      index < lines.length &&
      lines[index].includes("|") &&
      lines[index].trim()
    ) {
      const row = cells(lines[index]);
      rows.push(
        `<tr>${headers.map((_, column) => `<td>${renderInline(row[column] ?? "")}</td>`).join("")}</tr>`,
      );
      index++;
    }
    index--;
    output.push(
      "",
      `<table><thead><tr>${headers.map((header) => `<th>${renderInline(header)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`,
      "",
    );
  }
  return output.join("\n");
}

export function markdownToHtml(markdown) {
  // Markdown is parsed as text, never compiled or evaluated as MDX/JavaScript.
  const tree = processor.runSync(processor.parse(withTables(markdown)));
  return toHtml(tree, { allowDangerousHtml: true });
}
