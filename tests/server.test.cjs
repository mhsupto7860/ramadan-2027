const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createServer } = require("../server");

let server;
let baseUrl;
let fixtureDir;

before(async () => {
  fixtureDir = fs.mkdtempSync(path.join(os.tmpdir(), "ramadan-server-test-"));
  fs.writeFileSync(path.join(fixtureDir, "index.html"), '<main id="app">Ramadan 2027</main>');
  fs.writeFileSync(path.join(fixtureDir, "app.js"), '"use strict";');
  fs.writeFileSync(path.join(fixtureDir, "manifest.json"), '{"name":"Ramadan 2027"}');
  fs.writeFileSync(path.join(fixtureDir, "styles.css"), "body { margin: 0; }");

  server = createServer(fixtureDir);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  baseUrl = "http://127.0.0.1:" + server.address().port;
});

after(async () => {
  if (server) {
    server.closeAllConnections();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
  if (fixtureDir) fs.rmSync(fixtureDir, { recursive: true, force: true });
});

test("serves the app shell with safe response headers", async () => {
  const response = await fetch(baseUrl + "/");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.match(html, /Ramadan 2027/);
});

test("serves app assets and query-based navigation", async () => {
  const [script, manifest, deepLink] = await Promise.all([
    fetch(baseUrl + "/app.js"),
    fetch(baseUrl + "/manifest.json"),
    fetch(baseUrl + "/?page=quran")
  ]);

  assert.equal(script.status, 200);
  assert.match(script.headers.get("content-type"), /javascript/);
  assert.equal(manifest.status, 200);
  assert.match(manifest.headers.get("content-type"), /application\/json/);
  assert.equal(deepLink.status, 200);
  assert.match(await deepLink.text(), /id="app"/);
});

test("supports HEAD requests without returning a body", async () => {
  const response = await fetch(baseUrl + "/styles.css", { method: "HEAD" });

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/css/);
  assert.equal(await response.text(), "");
});

test("exposes a non-cacheable health endpoint", async () => {
  const response = await fetch(baseUrl + "/health");

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("rejects unsupported methods and paths", async () => {
  const [methodResponse, pathResponse, traversalResponse] = await Promise.all([
    fetch(baseUrl + "/", { method: "POST" }),
    fetch(baseUrl + "/server.js"),
    fetch(baseUrl + "/%2e%2e/server.js")
  ]);

  assert.equal(methodResponse.status, 405);
  assert.equal(methodResponse.headers.get("allow"), "GET, HEAD");
  assert.equal(pathResponse.status, 404);
  assert.equal(traversalResponse.status, 404);
});
