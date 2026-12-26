import console from "node:console";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const vercelPath = path.join(rootDir, "vercel.json");

if (!fs.existsSync(distDir)) {
  console.error("ERROR: dist/ not found. Run npm run build first.");
  process.exit(1);
}

const vercelCfg = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
const cspHeader = vercelCfg.headers?.[0]?.headers?.find(
  (h) => h.key.toLowerCase() === "content-security-policy",
)?.value;

if (!cspHeader) {
  console.error("ERROR: Missing Content-Security-Policy in vercel.json.");
  process.exit(1);
}

if (/unsafe-inline|unsafe-eval/i.test(cspHeader)) {
  console.error("ERROR: CSP must not contain unsafe-inline or unsafe-eval.");
  process.exit(1);
}

const allowedHashes = new Set(
  [...cspHeader.matchAll(/'sha256-[A-Za-z0-9+/=]+'/g)].map((m) => m[0]),
);

const htmlFiles = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
};
walk(distDir);

const foundHashes = new Set();
const failures = [];

for (const file of htmlFiles) {
  const rel = path.relative(rootDir, file);
  const html = fs.readFileSync(file, "utf8");

  for (const match of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const body = match[1];
    if (!body) continue;
    const digest = crypto
      .createHash("sha256")
      .update(body, "utf8")
      .digest("base64");
    const token = `'sha256-${digest}'`;
    foundHashes.add(token);
    if (!allowedHashes.has(token)) {
      failures.push(`Unapproved inline script hash ${token} in ${rel}`);
    }
  }

  if (/<style\b/i.test(html)) {
    failures.push(`Unexpected inline <style> block in ${rel}`);
  }
  if (/\sstyle="/i.test(html)) {
    failures.push(`Unexpected inline style="" attribute in ${rel}`);
  }
  if (/\son[a-z]+="/i.test(html)) {
    failures.push(`Unexpected inline event handler in ${rel}`);
  }
}

for (const stale of allowedHashes) {
  if (!foundHashes.has(stale)) {
    failures.push(`Stale CSP script hash ${stale} in vercel.json`);
  }
}

if (failures.length > 0) {
  for (const msg of failures) console.error(`CSP_ERROR: ${msg}`);
  process.exit(1);
}

console.log(
  `CSP_VERIFIED: ${htmlFiles.length} HTML files, ${foundHashes.size} matched inline script hash(es).`,
);
