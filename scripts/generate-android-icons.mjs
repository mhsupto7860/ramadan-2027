import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const androidRes = join(root, "android", "app", "src", "main", "res");
const sourceIcon = join(root, "assets", "ramadan-2027-icon.webp");
const icon = await sharp(sourceIcon).rotate().resize(512, 512, { fit: "cover" }).png().toBuffer();

const densities = [
  ["mdpi", 48, 108],
  ["hdpi", 72, 162],
  ["xhdpi", 96, 216],
  ["xxhdpi", 144, 324],
  ["xxxhdpi", 192, 432]
];

for (const [density, legacySize, adaptiveSize] of densities) {
  const dir = join(androidRes, `mipmap-${density}`);
  await mkdir(dir, { recursive: true });
  const legacy = await sharp(icon).resize(legacySize, legacySize).png().toBuffer();
  await writeFile(join(dir, "ic_launcher.png"), legacy);
  await writeFile(join(dir, "ic_launcher_round.png"), legacy);

  const foregroundSize = Math.round(adaptiveSize * 0.72);
  const pad = Math.floor((adaptiveSize - foregroundSize) / 2);
  const foreground = await sharp(icon)
    .resize(foregroundSize, foregroundSize, { fit: "contain" })
    .extend({
      top: pad,
      bottom: adaptiveSize - foregroundSize - pad,
      left: pad,
      right: adaptiveSize - foregroundSize - pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toBuffer();
  await writeFile(join(dir, "ic_launcher_foreground.png"), foreground);
}

const adaptiveDir = join(androidRes, "mipmap-anydpi-v26");
await mkdir(adaptiveDir, { recursive: true });
const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;
await writeFile(join(adaptiveDir, "ic_launcher.xml"), adaptiveXml);
await writeFile(join(adaptiveDir, "ic_launcher_round.xml"), adaptiveXml);

const valuesDir = join(androidRes, "values");
await mkdir(valuesDir, { recursive: true });
await writeFile(
  join(valuesDir, "ic_launcher_background.xml"),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#05251D</color>
</resources>
`
);

const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const [major = 1, minor = 0, patch = 0] = pkg.version.split(".").map(Number);
const versionCode = major * 1_000_000 + minor * 1_000 + patch;
const gradlePath = join(root, "android", "app", "build.gradle");
let gradle = await readFile(gradlePath, "utf8");
if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+['"][^'"]+['"]/.test(gradle)) {
  throw new Error("Could not find Android versionCode/versionName in app/build.gradle.");
}
gradle = gradle
  .replace(/versionCode\s+\d+/, `versionCode ${versionCode}`)
  .replace(/versionName\s+['"][^'"]+['"]/, `versionName "${pkg.version}"`);
await writeFile(gradlePath, gradle);
console.log(`Generated branded Android launcher icons and set app version ${pkg.version} (${versionCode}).`);
