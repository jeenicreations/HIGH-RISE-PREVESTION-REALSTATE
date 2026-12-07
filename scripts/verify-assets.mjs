import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync("src/data/project1.ts", "utf8");
const matches = [...src.matchAll(/"(\/projects\/project-1\/[^"]+)"/g)].map(
  (m) => m[1]
);
const unique = [...new Set(matches)];
const missing = unique.filter(
  (u) => !fs.existsSync(path.join("public", u.replace(/^\//, "")))
);

// Also ensure all 42 pages exist
const missingPages = [];
for (let p = 1; p <= 42; p++) {
  const file = `public/projects/project-1/pages/page-${String(p).padStart(2, "0")}.webp`;
  if (!fs.existsSync(file)) missingPages.push(file);
}

console.log(`Unique referenced assets: ${unique.length}`);
console.log(`Missing referenced assets: ${missing.length}`, missing);
console.log(`Missing PDF pages (1..42): ${missingPages.length}`, missingPages);

if (missing.length > 0 || missingPages.length > 0) {
  process.exit(1);
}
