"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = __dirname;
const PUBLIC_FILES = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/styles.css", "styles.css"],
  ["/app.js", "app.js"],
  ["/time-utils.js", "time-utils.js"],
  ["/districts.json", "districts.json"],
  ["/manifest.json", "manifest.json"],
  ["/icon.svg", "icon.svg"],
  ["/pwa-192x192.png", "pwa-192x192.png"],
  ["/pwa-512x512.png", "pwa-512x512.png"],
  ["/pwa-maskable-512x512.png", "pwa-maskable-512x512.png"],
  ["/apple-touch-icon.png", "apple-touch-icon.png"],
  ["/service-worker.js", "service-worker.js"]
]);

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8"
};

function createServer(rootDir = ROOT_DIR) {
  return http.createServer((request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

    const send = (status, body, headers = {}) => {
      response.writeHead(status, headers);
      response.end(request.method === "HEAD" ? undefined : body);
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      send(405, "Method Not Allowed", { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
      return;
    }

    let pathname;
    try {
      pathname = new URL(request.url || "/", "http://localhost").pathname;
    } catch {
      send(400, "Bad Request", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }

    if (pathname === "/health") {
      send(200, JSON.stringify({ status: "ok" }), {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      });
      return;
    }

    const fileName = PUBLIC_FILES.get(pathname);
    if (!fileName) {
      send(404, "Not Found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }

    const filePath = path.join(rootDir, fileName);
    fs.readFile(filePath, (error, contents) => {
      if (error) {
        const status = error.code === "ENOENT" ? 404 : 500;
        send(status, status === 404 ? "Not Found" : "Internal Server Error", {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store"
        });
        return;
      }

      const isMutableShell = fileName === "index.html" || fileName === "service-worker.js";
      send(200, contents, {
        "Content-Type": CONTENT_TYPES[path.extname(fileName)] || "application/octet-stream",
        "Cache-Control": isMutableShell ? "no-cache" : "public, max-age=300"
      });
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || "127.0.0.1";
  createServer().listen(port, host, () => {
    console.log("Ramadan 2027 development server: http://" + host + ":" + port);
  });
}

module.exports = { createServer };
