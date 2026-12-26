/**
 * Booking-click report: npm run clicks [days]
 *
 * Reads the click records the live site saves (see src/lib/affiliate-clicks.ts)
 * and prints them by month, hotel, page and button. Read only.
 */
import { get, list } from "@vercel/blob";

const days = Number(process.argv[2] ?? 90);
if (!Number.isFinite(days) || days <= 0) {
  console.error("Give a number of days, for example: npm run clicks 30");
  process.exit(1);
}
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is missing from .env.local.");
  process.exit(1);
}

const since = new Date(Date.now() - days * 86_400_000).toISOString();
const files = [];
let cursor;
do {
  const page = await list({ prefix: "affiliate/clicks/", cursor, limit: 1000 });
  // …/clicks/<date>/<hotel>-<suffix>.json
  files.push(...page.blobs.filter((blob) => blob.pathname.split("/")[2] >= since.slice(0, 10)));
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);

const clicks = [];
for (let i = 0; i < files.length; i += 20) {
  const batch = await Promise.all(files.slice(i, i + 20).map(async ({ pathname }) => {
    const file = await get(pathname, { access: "private" });
    if (!file || file.statusCode !== 200) throw new Error(`Could not read ${pathname}`);
    return new Response(file.stream).json();
  }));
  clicks.push(...batch.filter((click) => click.ts >= since));
}

function table(title, key) {
  const counts = new Map();
  for (const click of clicks) counts.set(key(click), (counts.get(key(click)) ?? 0) + 1);
  console.log(`\n${title}`);
  for (const [name, count] of [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 25)) {
    console.log(`${String(count).padStart(5)}  ${name}`);
  }
}

console.log(`Booking clicks in the last ${days} days: ${clicks.length}`);
if (clicks.length) {
  console.log(`On links that can earn commission: ${clicks.filter((click) => click.tracked).length}`);
  table("By month", (click) => click.ts.slice(0, 7));
  table("By hotel", (click) => click.hotel);
  table("By page", (click) => click.page ?? "not recorded (before 27 December 2026)");
  table("By button", (click) => click.placement);
  table("Sent to", (click) => click.network);
}
