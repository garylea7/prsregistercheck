import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const OUT_DIR = path.resolve(process.cwd(), "out");

function walkHtml(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtml(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

describe("Compiled HTML SEO metadata guard", () => {
  it("enforces titles <= 65 chars and meta descriptions < 160 chars on all indexable pages", () => {
    const htmlFiles = walkHtml(OUT_DIR);
    if (htmlFiles.length === 0) return;

    const violations: string[] = [];
    for (const file of htmlFiles) {
      const rel = path.relative(OUT_DIR, file).replace(/\\/g, "/");
      if (rel === "404.html" || rel === "_not-found.html" || rel.startsWith("embed/")) continue;

      const html = fs.readFileSync(file, "utf8");
      if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) continue;

      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i);
      const title = titleMatch?.[1]?.replace(/&amp;/g, "&").replace(/&#x27;/g, "'") ?? "";
      const desc = descMatch?.[1]?.replace(/&amp;/g, "&").replace(/&#x27;/g, "'") ?? "";

      if (!title || title.length > 65) {
        violations.push(`${rel}: title (${title.length} chars) -> "${title}"`);
      }
      if (!desc || desc.length >= 160) {
        violations.push(`${rel}: description (${desc.length} chars) -> "${desc}"`);
      }
    }
    expect(violations).toEqual([]);
  });
});
