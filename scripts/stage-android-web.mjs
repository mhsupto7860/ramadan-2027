import { mkdir, copyFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const webDir = resolve(root, "www");
const files = [
  "index.html",
  "styles.css",
  "app.js",
  "time-utils.js",
  "service-worker.js",
  "manifest.json",
  "districts.json",
  "icon.svg",
  "pwa-192x192.png",
  "pwa-512x512.png",
  "pwa-maskable-512x512.png",
  "apple-touch-icon.png"
];

await mkdir(webDir, { recursive: true });
for (const file of files) {
  const source = resolve(root, file);
  await access(source);
  await copyFile(source, resolve(webDir, file));
}
const sourceIcon = resolve(root, "assets", "ramadan-2027-icon.webp");
await access(sourceIcon);
await mkdir(resolve(webDir, "assets"), { recursive: true });
await copyFile(sourceIcon, resolve(webDir, "assets", "ramadan-2027-icon.webp"));
console.log(`Staged ${files.length + 1} web app assets into www/ for Android.`);
