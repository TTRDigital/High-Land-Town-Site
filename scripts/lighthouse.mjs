// Serves ./out and runs Lighthouse (mobile) on a few pages. Writes docs/lighthouse/after-*.json and prints scores.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { serve } from "./screenshots.mjs";

const pages = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/services/restorative-dentistry/dental-implants/"];
const srv = await serve(4174);
mkdirSync("docs/lighthouse", { recursive: true });
for (const path of pages) {
  const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
  const outFile = resolve(`docs/lighthouse/after-${name}-mobile.json`);
  // Spawn asynchronously so the in-process static server keeps answering requests while Lighthouse runs.
  await new Promise((res, rej) => {
    const child = spawn("npx", ["-y", "lighthouse@12", `http://localhost:4174${path}`, "--output=json", `--output-path=${outFile}`, "--chrome-flags=--headless --no-sandbox", "--only-categories=performance,accessibility,best-practices,seo", "--quiet"], { stdio: "inherit", cwd: tmpdir() });
    child.on("exit", (code) => (code === 0 ? res() : rej(new Error(`lighthouse exited ${code}`))));
  });
  const r = JSON.parse(readFileSync(outFile, "utf8"));
  const sc = Object.fromEntries(Object.entries(r.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  const a = r.audits;
  console.log(path, sc, { lcp: a["largest-contentful-paint"].displayValue, tbt: a["total-blocking-time"].displayValue, cls: a["cumulative-layout-shift"].displayValue, bytes: a["total-byte-weight"].displayValue });
  writeFileSync(outFile.replace(".json", ".summary.json"), JSON.stringify({ path, scores: sc }, null, 1));
}
srv.close();
