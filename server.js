const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const ROOT_DIR = __dirname;

const PUBLIC_FILES = new Set([
  "/index.html",
  "/styles.css",
  "/app.js",
  "/time-utils.js",
  "/districts.json",
  "/manifest.json",
  "/icon.svg",
  "/pwa-192x192.png",
  "/pwa-512x512.png",
  "/pwa-maskable-512x512.png",
  "/apple-touch-icon.png",
  "/service-worker.js"
]);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return next();
  }

  if (req.path === "/") {
    return res.sendFile(path.join(ROOT_DIR, "index.html"));
  }

  if (PUBLIC_FILES.has(req.path)) {
    const filePath = path.join(ROOT_DIR, req.path.slice(1));
    if (req.path === "/service-worker.js") {
      res.setHeader("Cache-Control", "no-store");
    }
    return res.sendFile(filePath);
  }

  return next();
});

app.use((_req, res) => {
  res.status(404).send("Not Found");
});

app.listen(PORT, HOST, () => {
  console.log(`Ramadan 2027 server running at http://${HOST}:${PORT}`);
});
