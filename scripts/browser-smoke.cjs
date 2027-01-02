const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT) || 3187;
const baseUrl = "http://127.0.0.1:" + port;
const server = spawn(process.execPath, [path.join(root, "server.js")], {
  cwd: root,
  env: { ...process.env, HOST: "127.0.0.1", PORT: String(port) },
  stdio: "ignore"
});

async function waitForServer() {
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error("Development server exited before becoming ready.");
    }
    try {
      const response = await fetch(baseUrl + "/health");
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Development server did not become ready in time.");
}

function mockTimings() {
  return {
    Fajr: "05:20",
    Sunrise: "06:35",
    Dhuhr: "12:10",
    Asr: "15:30",
    Maghrib: "17:45",
    Sunset: "17:50",
    Isha: "19:00",
    Imsak: "05:10",
    Midnight: "00:10"
  };
}

async function main() {
  await waitForServer();

  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  const apiCalls = [];

  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route("https://api.aladhan.com/**", async (route) => {
    const url = new URL(route.request().url());
    apiCalls.push(url);

    if (url.pathname.includes("/qibla/")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ code: 200, data: { direction: 123.4 } })
      });
      return;
    }

    if (url.pathname.endsWith("/calendar")) {
      const month = Number(url.searchParams.get("month"));
      const year = Number(url.searchParams.get("year"));
      const totalDays = new Date(year, month, 0).getDate();
      const data = Array.from({ length: totalDays }, (_, index) => {
        const date = new Date(Date.UTC(year, month - 1, index + 1));
        const formatted = [
          String(date.getUTCDate()).padStart(2, "0"),
          String(date.getUTCMonth() + 1).padStart(2, "0"),
          date.getUTCFullYear()
        ].join("-");
        return {
          date: { gregorian: { date: formatted } },
          timings: mockTimings()
        };
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ code: 200, data })
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ code: 200, data: { timings: mockTimings() } })
    });
  });

  await page.route("https://api.alquran.cloud/**", (route) => route.abort());
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());

  try {
    await page.addInitScript(() => {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
      window.__corruptPrayerCacheKey = "times-Dhaka-" + values.year + "-" + values.month + "-" + values.day + "-m1-s1";
      sessionStorage.setItem(window.__corruptPrayerCacheKey, "{ invalid cache JSON");
    });
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => {
      const district = document.querySelector("#top-city");
      const cacheKey = window.__corruptPrayerCacheKey;
      if (!district || district.options.length !== 13 || !cacheKey) return false;
      const cached = sessionStorage.getItem(cacheKey);
      if (!cached) return false;
      try {
        const parsed = JSON.parse(cached);
        return Boolean(parsed && parsed.Fajr && parsed.Maghrib);
      } catch {
        return false;
      }
    });

    assert.equal(await page.locator("#top-division").inputValue(), "Dhaka");
    assert.equal(await page.locator("#top-city").inputValue(), "Dhaka");

    await page.locator('.nav-link[data-page="settings"]').click();
    await page.locator("#setting-method").waitFor();
    await page.locator("#setting-method").selectOption("3");
    await page.locator("#setting-asr-school").selectOption("0");
    await page.locator("#save-settings").click();

    const savedSettings = await page.evaluate(() => ({
      method: localStorage.getItem("ramadan-prayer-method"),
      school: localStorage.getItem("ramadan-asr-school")
    }));
    assert.deepEqual(savedSettings, { method: "3", school: "0" });

    await page.locator('.nav-link[data-page="prayer"]').click();
    await page.waitForFunction(() => document.querySelectorAll(".prayer-row").length >= 5);
    assert.ok(apiCalls.some((url) =>
      url.pathname.includes("/timings/") &&
      url.searchParams.get("method") === "3" &&
      url.searchParams.get("school") === "0"
    ), "Prayer API requests must use the selected calculation method and Asr school.");

    await page.locator('.nav-link[data-page="calendar"]').click();
    await page.waitForFunction(() => document.querySelectorAll("#calendar-table tbody tr").length === 30);
    assert.ok(apiCalls.some((url) =>
      url.pathname.endsWith("/calendar") &&
      url.searchParams.get("method") === "3" &&
      url.searchParams.get("school") === "0"
    ), "Calendar API requests must use the selected calculation method and Asr school.");

    await page.locator("#top-division").selectOption("Chattogram");
    await page.waitForFunction(() => document.querySelector("#top-city").options.length === 11);
    await page.locator("#top-city").selectOption("Cumilla");
    assert.equal(await page.evaluate(() => localStorage.getItem("ramadan-city")), "Cumilla");

    await page.locator("#language-toggle").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.locator("#theme-toggle").click();
    assert.equal(await page.locator("body").getAttribute("data-theme"), "light");

    await page.locator('.nav-link[data-page="tools"]').click();
    await page.locator("#tasbih-tap").click();
    assert.equal(await page.locator("#tasbih-count").textContent(), "1");

    await page.locator('[data-tool="qibla"]').click();
    await page.locator("#load-qibla").click();
    await page.waitForFunction(() => document.querySelector("#qibla-degree")?.textContent === "123°");

    await page.locator('.nav-link[data-page="home"]').click();
    await page.locator("#home-install-btn").click();
    await page.locator("#install-modal").waitFor({ state: "visible" });
    assert.equal(await page.evaluate(() => document.activeElement.id), "install-modal-close");

    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "install-modal-ok");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "install-modal-close");
    await page.keyboard.press("Shift+Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "install-modal-ok");
    await page.locator("#install-modal-ok").click();
    await page.locator("#install-modal").waitFor({ state: "hidden" });

    await page.setViewportSize({ width: 390, height: 844 });
    assert.notEqual(await page.locator(".mobile-footer").evaluate((el) => getComputedStyle(el).display), "none");

    await page.context().setOffline(true);
    await page.waitForFunction(() => document.querySelector("#offline-banner")?.hidden === false);
    await page.context().setOffline(false);
    await page.waitForFunction(() => document.querySelector("#offline-banner")?.hidden === true);

    assert.deepEqual(pageErrors, [], "The browser reported uncaught JavaScript errors.");
    process.stdout.write("Browser smoke tests passed: settings, method-aware prayer/calendar requests, district selection, language/theme, Tasbih, Qibla, install-dialog keyboard focus, mobile navigation and online/offline status.\n");
  } finally {
    await browser.close();
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill("SIGTERM");
  });
