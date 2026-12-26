import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { cwd } from "node:process";

const rootDir = cwd();
const distRoot = path.resolve(rootDir, "dist");
const vercelCfg = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, "vercel.json"), "utf8"),
);
const configuredHeaders = Object.fromEntries(
  vercelCfg.headers[0].headers.map((h) => [h.key, h.value]),
);
const localCsp = configuredHeaders["Content-Security-Policy"].replace(
  /;\s*upgrade-insecure-requests\b/,
  "",
);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath =
    urlPath === "/"
      ? path.join(distRoot, "index.html")
      : path.join(distRoot, urlPath.replace(/^\//, ""));

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, {
      ...configuredHeaders,
      "Content-Security-Policy": localCsp,
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
    });
    res.end(fs.readFileSync(filePath));
  } else {
    res.writeHead(404, configuredHeaders);
    res.end("Not found");
  }
});

server.listen(4328, "127.0.0.1");
