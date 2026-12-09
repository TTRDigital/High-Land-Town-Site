// Serves ./out and captures full-page screenshots at 1440 / 768 / 390 into docs/screenshots/.
import { createServer } from "node:http";
import { gzipSync } from "node:zlib";
import { readFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";
import { createRequire } from "node:module";
// Playwright is pre-installed globally in the build environment; CJS require honors NODE_PATH.
const { chromium } = createRequire(import.meta.url)("playwright");

const OUT = "out";
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain", ".json": "application/json" };
export function serve(port = 4173) {
  const srv = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    let f = join(OUT, p);
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
    if (!existsSync(f) && existsSync(f + ".html")) f = f + ".html";
    if (!existsSync(f)) { res.writeHead(404); res.end(readFileSync(join(OUT, "404.html"))); return; }
    // Mirror Vercel: compress text assets and send long cache headers for hashed files.
    const type = types[extname(f)] ?? "application/octet-stream";
    const body = readFileSync(f);
    const compressible = /^(text\/|application\/(javascript|json)|image\/svg)/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
    const headers = { "content-type": type, ...(process.env.NEXT_PUBLIC_STAGING === "false" ? {} : { "x-robots-tag": "noindex, nofollow" }), "cache-control": p.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "public, max-age=0, must-revalidate" };
    if (compressible) { headers["content-encoding"] = "gzip"; res.writeHead(200, headers); res.end(gzipSync(body)); return; }
    res.writeHead(200, headers);
    res.end(body);
  });
  return new Promise((r) => srv.listen(port, () => r(srv)));
}

if (process.argv[1]?.endsWith("screenshots.mjs")) {
  const pages = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/services/restorative-dentistry/dental-implants/", "/about-us/", "/contact-us/"];
  const srv = await serve();
  const b = await chromium.launch();
  mkdirSync("docs/screenshots", { recursive: true });
  for (const path of pages) {
    const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
    for (const w of [1440, 768, 390]) {
      const ctx = await b.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      await p.goto(`http://localhost:4173${path}`, { waitUntil: "networkidle" });
      // Scroll through the page so lazy-loaded images are fetched, then wait until every image has decoded.
      await p.evaluate(async () => { document.documentElement.style.scrollBehavior = "auto"; for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo(0, 0); });
      await p.waitForLoadState("networkidle");
      await p.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {})))));
      await p.waitForTimeout(400);
      await p.screenshot({ path: `docs/screenshots/${name}-${w}.png`, fullPage: true });
      await ctx.close();
      console.log("saved", `docs/screenshots/${name}-${w}.png`);
    }
  }
  await b.close();
  srv.close();
}
