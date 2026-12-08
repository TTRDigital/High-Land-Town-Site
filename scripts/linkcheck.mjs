// Checks every internal link, image and asset in the static export resolves to a file. Exits 1 on any 404.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const OUT = "out";
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (extname(p) === ".html") files.push(p);
  }
})(OUT);

const attrRe = /(?:href|src|srcset|content)=["']([^"']+)["']/g;
const bad = new Map();
let checked = 0;
for (const f of files) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(attrRe)) {
    for (let url of m[1].split(",").map((s) => s.trim().split(" ")[0])) {
      if (!url || /^(https?:|mailto:|tel:|sms:|data:|javascript:|#)/.test(url)) continue;
      url = url.split("#")[0].split("?")[0];
      if (!url.startsWith("/")) continue;
      checked++;
      const candidates = [join(OUT, url), join(OUT, url, "index.html"), join(OUT, url.replace(/\/$/, "") + ".html")];
      if (!candidates.some((c) => existsSync(c) && statSync(c).isFile())) {
        if (!bad.has(url)) bad.set(url, []);
        bad.get(url).push(f);
      }
    }
  }
}
console.log(`Checked ${checked} internal references across ${files.length} pages.`);
if (bad.size) {
  for (const [u, from] of bad) console.log(`404 ${u}  <- ${from.slice(0, 3).join(", ")}${from.length > 3 ? ` (+${from.length - 3})` : ""}`);
  process.exit(1);
}
console.log("No broken internal links.");
