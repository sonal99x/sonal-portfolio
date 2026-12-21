// Usage: npm run build && npm run seo
// Audits prerendered pages in .next/server/app/*.html for common on-page SEO issues.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = ".next/server/app";
if (!existsSync(dir)) { console.error("Run `npm run build` first."); process.exit(1); }
const files = readdirSync(dir).filter((f) => f.endsWith(".html") && !/^_|404|500/.test(f));
const pick = (h, re) => (h.match(re) || [])[1];
let problems = 0;

for (const f of files) {
  const h = readFileSync(join(dir, f), "utf8");
  const title = pick(h, /<title>([^<]*)<\/title>/);
  const desc = pick(h, /<meta name="description" content="([^"]*)"/);
  const issues = [];
  if (!title) issues.push("missing <title>");
  else if (title.length < 20 || title.length > 65) issues.push(`title length ${title.length} (aim 20-65)`);
  if (!desc) issues.push("missing meta description");
  else if (desc.length < 70 || desc.length > 165) issues.push(`description length ${desc.length} (aim 70-160)`);
  if (!/<link rel="canonical"/.test(h)) issues.push("missing canonical");
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) issues.push(`${h1} <h1> tags (want 1)`);
  if (!/property="og:title"/.test(h)) issues.push("missing og:title");
  if (!/property="og:image"/.test(h)) issues.push("missing og:image");
  if (!/name="twitter:card"/.test(h)) issues.push("missing twitter:card");
  if (!/application\/ld\+json/.test(h)) issues.push("missing JSON-LD");
  if (!/<html[^>]*lang=/.test(h)) issues.push("missing html lang");
  const noAlt = (h.match(/<img\b(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (noAlt) issues.push(`${noAlt} <img> without alt`);
  if (/noindex/.test(h)) issues.push("page is noindex");
  problems += issues.length;
  console.log(`${issues.length ? "✗" : "✓"} ${f}${title ? `  — "${title}"` : ""}`);
  issues.forEach((i) => console.log(`    - ${i}`));
}
console.log(problems ? `\n${problems} issue(s) found.` : "\nAll checks passed.");
process.exit(problems ? 1 : 0);
