import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const json = (path) => JSON.parse(read(path));
const exists = (path) => existsSync(join(root, path));

const districts = json("districts.json").districts;
const expectedCounts = {
  Barishal: 6,
  Chattogram: 11,
  Dhaka: 13,
  Khulna: 10,
  Mymensingh: 4,
  Rajshahi: 8,
  Rangpur: 8,
  Sylhet: 4
};

assert.equal(districts.length, 64, "The district index must contain exactly 64 districts.");
assert.equal(new Set(districts.map((item) => item.name)).size, 64, "District identifiers must be unique.");

const counts = {};
for (const district of districts) {
  assert.ok(district.name && district.bn_name, "Every district needs Bangla and English names.");
  assert.ok(district.division && district.division_bn, "Every district needs Bangla and English division names.");
  assert.ok(Number.isFinite(district.lat) && Number.isFinite(district.lon), district.name + " needs numeric coordinates.");
  assert.ok(district.lat >= 20 && district.lat <= 27, district.name + " latitude is outside Bangladesh bounds.");
  assert.ok(district.lon >= 88 && district.lon <= 93, district.name + " longitude is outside Bangladesh bounds.");
  counts[district.division] = (counts[district.division] || 0) + 1;
}

assert.deepEqual(counts, expectedCounts, "Division membership and district totals must match the expected 8-division structure.");
assert.ok(districts.some((item) => item.name === "Cumilla"), "Current English spelling Cumilla is required.");
assert.ok(districts.some((item) => item.name === "Cox's Bazar"), "Current English spelling Cox's Bazar is required.");

const html = read("index.html");
const app = read("app.js");
const css = read("styles.css");
const worker = read("service-worker.js");
const manifest = json("manifest.json");
const packageJson = json("package.json");
const server = read("server.js");
const ci = read(".github/workflows/ci.yml");
const readme = read("README.md");

const headerStart = html.indexOf('<header class="topbar">');
const mainStart = html.indexOf('<main id="app"');
assert.ok(headerStart >= 0 && mainStart > headerStart, "The page must have a header before the main landmark.");
const header = html.slice(headerStart, mainStart);
assert.ok(header.includes('id="top-division"'), "Division selector must be in the header.");
assert.ok(header.includes('id="top-city"'), "District selector must be in the header.");
assert.ok(header.indexOf('id="top-division"') < header.indexOf('id="top-city"'), "Division selector must appear before district selector.");
assert.ok(!app.includes("setting-division") && !app.includes("setting-city"), "Obsolete Settings location selectors must not return.");

const utilityVersion = html.match(/src="\.\/time-utils\.js\?v=(\d+)"/);
const appVersion = html.match(/src="\.\/app\.js\?v=(\d+)"/);
const cssVersion = html.match(/href="\.\/styles\.css\?v=(\d+)"/);
const workerVersion = worker.match(/const CACHE_NAME = "ramadan-2027-app-v(\d+)"/);
const registrationVersion = app.match(/register\("\.\/service-worker\.js\?v=(\d+)"/);

assert.ok(utilityVersion && appVersion && cssVersion && workerVersion && registrationVersion, "Versioned PWA assets and service worker must be present.");
assert.equal(utilityVersion[1], appVersion[1], "App and time utility versions must match.");
assert.equal(utilityVersion[1], cssVersion[1], "All client asset versions must match.");
assert.equal(utilityVersion[1], workerVersion[1], "Service worker cache version must match client assets.");
assert.equal(utilityVersion[1], registrationVersion[1], "Service worker registration version must match client assets.");
assert.ok(html.indexOf("time-utils.js?v=") < html.indexOf("app.js?v="), "Time utilities must load before the main application.");
assert.ok(app.includes("const PRAYER_METHODS = Object.freeze(["), "Users must be able to choose a prayer calculation method.");
assert.ok(app.includes('localStorage.getItem("ramadan-prayer-method")'), "Prayer calculation method must be persisted.");
assert.ok(app.includes('localStorage.getItem("ramadan-asr-school")'), "Asr school must be persisted.");
assert.ok(app.includes('method="+requestedMethod+"&school="+requestedSchool'), "Prayer API requests must use the selected calculation settings.");
assert.ok(app.includes("prayerConfigKey(requestedMethod,requestedSchool)"), "Prayer and calendar caches must be keyed by calculation settings.");
assert.ok(app.includes("function readPrayerCache(key)"), "Corrupt prayer-time cache entries must be recoverable.");
assert.ok(app.includes("function fetchWithTimeout(url, timeoutMs=15000)"), "Network requests must have a timeout.");
assert.ok(app.includes("window.RamadanTime.formatPrayerTime"), "The app must use the tested 12-hour formatter.");
assert.ok(app.includes("timeOnly(state.times[field])"), "Reminder calculations must use the original API time.");
assert.ok(app.includes("window.RamadanTime.parseTime(target)"), "Reminder calculations must validate raw time values.");
assert.ok(app.includes("displayTime(target)"), "Only the reminder label should use the display formatter.");
assert.ok(app.includes("function invalidateLocationRequests()"), "Changing districts must invalidate pending requests.");
assert.ok(app.includes("requestId!==PRAYER_REQUEST_ID"), "Stale prayer-time requests must be ignored.");
assert.ok(app.includes("requestId!==CALENDAR_REQUEST_ID"), "Stale calendar requests must be ignored.");
assert.ok(app.includes("requestId!==QIBLA_REQUEST_ID"), "Stale Qibla requests must be ignored.");
assert.ok(app.includes("surah-index.json"), "The Quran Surah index must be available offline.");
assert.ok(app.includes("safeText(displayTime(state.times[k]))"), "API-derived prayer times must be escaped before HTML rendering.");
assert.ok(app.includes("state.installReturnFocus=document.activeElement"), "The install dialog must remember its previous focus target.");
assert.ok(app.includes('e.key!=="Tab"'), "The install dialog must constrain keyboard focus.");
assert.ok(app.includes("const focusable=Array.from(modal.querySelectorAll("), "The install dialog focus trap must collect all focusable controls.");
assert.ok(app.includes("navigator.maxTouchPoints > 1"), "Touch-enabled iPadOS devices must be recognized for install guidance.");
assert.ok(!app.includes("অ্যান্ড্রয়েড ফোনে অ্যাপ হিসেবে ব্যবহার করুন"), "Install messaging must not incorrectly exclude iOS devices.");

assert.ok(css.includes(":focus-visible"), "Keyboard focus styles are required.");
assert.ok(css.includes("prefers-reduced-motion"), "Reduced-motion preferences must be respected.");
assert.ok(html.includes('class="skip-link"'), "A skip-to-content link is required.");

assert.ok(manifest.name && manifest.short_name && manifest.start_url && manifest.scope, "PWA manifest metadata is incomplete.");
assert.ok(manifest.icons.length >= 3, "PWA must provide install-ready icons.");
for (const icon of manifest.icons) {
  assert.ok(exists(icon.src.replace(/^\.\//, "")), "Manifest icon is missing: " + icon.src);
  assert.ok(worker.includes(icon.src), "Service worker must precache manifest icon: " + icon.src);
}
assert.ok(exists("apple-touch-icon.png"), "The Apple touch icon must exist.");
assert.ok(worker.includes("./apple-touch-icon.png"), "The Apple touch icon must be precached.");
assert.ok(worker.includes("./time-utils.js"), "Service worker must cache the time utility module.");
assert.ok(worker.includes('const CACHE_NAME = "ramadan-2027-app-v16"'), "The PWA cache version must be current.");
assert.ok(worker.includes('event.request.mode === "navigate" ? caches.match("./index.html") : offlineResponse()'), "The service worker must not return app HTML for failed JSON or asset requests.");

assert.equal(packageJson.license, "MIT", "Package metadata and repository license must agree.");
assert.equal(packageJson.version, "1.1.0", "Package version must match the current feature release.");
assert.ok(packageJson.scripts["test:browser"], "A browser smoke-test command must be documented.");
assert.ok(exists("scripts/browser-smoke.cjs"), "Chromium browser smoke tests must be present.");
assert.ok(ci.includes("playwright@1.66.1") && ci.includes("npm run test:browser"), "CI must install the pinned Playwright runner and execute browser tests.");
assert.ok(packageJson.engines?.node && Number(packageJson.engines.node.match(/\d+/)?.[0]) >= 20, "Node.js 20 or later must be required.");
assert.equal(Object.keys(packageJson.dependencies || {}).length, 0, "The development server and checks should not add npm runtime dependencies.");
assert.ok(server.includes('require("node:http")') && server.includes('require("node:fs")'), "The development server must use Node built-ins.");
assert.ok(server.includes('request.method !== "GET" && request.method !== "HEAD"'), "The development server must reject unsupported HTTP methods.");
assert.ok(server.includes("PUBLIC_FILES.get(pathname)"), "The development server must serve an explicit allowlist only.");
assert.ok(exists("tests/server.test.cjs"), "HTTP server smoke tests are required.");
assert.ok(ci.includes("actions/checkout@v7"), "CI must use the current reviewed checkout major version.");
assert.ok(ci.includes("npm run ci"), "CI must run the repository quality suite.");
assert.ok(readme.includes("npm run dev"), "README must document the local development server.");
assert.ok(readme.includes("GitHub Pages") && readme.includes("main"), "README must document the Pages publishing source.");
assert.ok(!readme.includes("actions/workflows/deploy.yml"), "README must not link to the removed duplicate deployment workflow.");
assert.ok(!exists(".github/workflows/deploy.yml"), "There must not be a second Pages deployment workflow.");
assert.ok(!exists("bun.lock"), "A stale Bun lockfile must not remain when the project has no dependencies.");

console.log("Repository validation passed: Bangladesh district data, PWA assets, install accessibility, offline shell, zero-dependency server and CI configuration.");
