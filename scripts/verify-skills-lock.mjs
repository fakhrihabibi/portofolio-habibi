import console from "node:console";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const EXCLUDED_NAMES = new Set([".DS_Store", "Thumbs.db", ".git"]);
const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".woff2",
  ".pdf",
  ".ico",
]);

const lock = JSON.parse(fs.readFileSync("docs/skills-lock.json", "utf8"));

const walk = (base, rel = "") => {
  const out = [];
  for (const entry of fs.readdirSync(path.join(base, rel), {
    withFileTypes: true,
  })) {
    if (EXCLUDED_NAMES.has(entry.name)) continue;
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...walk(base, nextRel));
    else out.push(nextRel);
  }
  return out;
};

const hashFileNormalized = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  const buf = fs.readFileSync(filePath);
  if (BINARY_EXTENSIONS.has(ext)) {
    return crypto.createHash("sha256").update(buf).digest("hex");
  }
  const lfText = buf.toString("utf8").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(lfText, "utf8").digest("hex");
};

let ok = true;
for (const c of lock.candidates.filter((x) => x.status === "installed")) {
  const dir = c.installed_path || c.skill_path;
  if (!dir || !fs.existsSync(dir)) {
    console.error(`SKILL_MISSING: ${c.name}`);
    ok = false;
    continue;
  }
  const files = walk(dir).sort();
  const lines = files.map(
    (f) => `${f}:${hashFileNormalized(path.join(dir, f))}`,
  );
  const got = crypto
    .createHash("sha256")
    .update(lines.join("\n"), "utf8")
    .digest("hex");
  const expected = c.installed_integrity_hash || c.integrity_hash;
  if (got !== expected) {
    console.error(
      `SKILL_MISMATCH: ${c.name} (expected=${expected}, got=${got})`,
    );
    ok = false;
  } else {
    console.log(`SKILL_MATCH: ${c.name}`);
  }
}

if (!ok) process.exit(1);
console.log("ALL_7_SKILLS_VERIFIED");
