/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Makes the resized WebP copies that src/lib/image-loader.ts points to.
 * Runs before every build. The output, public/resized, is not committed.
 */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const sizes = require("../src/lib/image-sizes.json");

const ROOT = path.join(__dirname, "..", "public");
const OUT = path.join(ROOT, "resized");
const widths = [...sizes.small, ...sizes.device];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return full === OUT ? [] : walk(full);
    return /\.(jpe?g|png|webp|avif)$/i.test(entry.name) ? [full] : [];
  });

async function resize(file) {
  const relative = path.relative(ROOT, file);
  const changed = fs.statSync(file).mtimeMs;
  const targets = widths
    .map((width) => ({ width, target: path.join(OUT, String(width), `${relative}.webp`) }))
    .filter(({ target }) => !fs.existsSync(target) || fs.statSync(target).mtimeMs < changed);
  for (const { width, target } of targets) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target);
  }
  return targets.length;
}

(async () => {
  const queue = walk(ROOT);
  const total = queue.length;
  let made = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let file = queue.pop(); file; file = queue.pop()) {
        const count = await resize(file);
        made += count;
      }
    }),
  );
  console.log(`Resized photos: ${made} copies made for ${total} photos.`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
