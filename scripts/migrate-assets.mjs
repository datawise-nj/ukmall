/**
 * Migrates the ORIGINAL UK Mall photographs, logos, icons and video
 * from the live WordPress site (https://ukmall.pk) into /public/assets.
 *
 * - Files are copied byte-for-byte (no re-encoding, original quality kept).
 * - Files that already exist are skipped, so this is safe to run repeatedly
 *   (it runs automatically before `npm run dev` and `npm run build`).
 * - If a download fails, the site shows a neutral "original image pending"
 *   frame for that slot instead of any substitute picture.
 *
 * Usage:  npm run assets        (add --force to re-download everything)
 */
import { mkdir, writeFile, access, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets");
const SITE = "https://ukmall.pk";
const THEME = `${SITE}/wp-content/themes/generatepress_child/assets`;
const UPLOADS = `${SITE}/wp-content/uploads`;
const GALLERY = `${SITE}/wp-content/gallery/home-page-gallery`;
const FORCE = process.argv.includes("--force");

/** [destination (relative to public/assets), source URL] */
const manifest = [
  // Branding
  ["brand/ukmall-logo.png", `${UPLOADS}/2026/09/cropped-home_banner.png`],
  ["brand/ukmall-logo-full.png", `${UPLOADS}/2026/09/ukmall_logo.png`],
  ["brand/ukmall-icon.png", `${UPLOADS}/2026/10/UK-512x512-1.png`],

  // Hero video + key photographs
  ["video/ukmall-home.mp4", `${THEME}/videos/home.mp4`],
  ["photos/ukmall-exterior.png", `${THEME}/images/main_img.png`],
  ["photos/ukmall-shopping-center.jpeg", `${THEME}/images/home.jpeg`],
  ["photos/ukmall-inner.png", `${THEME}/images/inner_img.png`],
  ["photos/pattern.png", `${THEME}/images/home-1-background-patern-3.png`],

  // Services & amenities icons (original)
  ...[1, 2, 3, 4, 5, 6].map((n) => [`icons/amenity-${n}.png`, `${THEME}/images/icon-img-${n}.png`]),

  // Home page "Browse Brands" images
  ...[11, 21, 31, 41, 51, 61, 71, 81, 91, 101, 111, 121, 131, 141, 151, 171, 181].map((n) => [
    `brands/brand-${n}.png`,
    `${THEME}/images/brands/${n}.png`,
  ]),

  // "Top Brands" page logos
  ...[
    "download.jpg", "download.png",
    ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => [`download-${n}.jpg`, `download-${n}.png`]),
    "download-10.jpg",
    "KFC_logo.svg_.png",
    "burger-o-clock-logo.webp",
    "png-transparent-mcdonalds-logo-hamburger-history-of-mcdonald-s-nyse-mcd-food-mcdonald-s-logo-text-orange-fast-food-restaurant-thumbnail.png",
  ].map((f) => [`top-brands/${topBrandName(f)}`, `${UPLOADS}/2025/02/${f}`]),

  // UK Mall gallery (full-size originals)
  ...[
    12, 13, 22, 23, 32, 33, 34, 42, 43, 45, 46, 52, 53, 54, 55, 56, 62, 63, 71, 82, 92, 102, 112, 113,
    114, 122, 123, 124, 132, 141, 151, 172, 182, 183,
  ].map((n) => [`gallery/ukmall-${n}.png`, `${GALLERY}/${n}.png`]),
];

function topBrandName(f) {
  if (f.startsWith("KFC")) return "kfc.png";
  if (f.startsWith("burger")) return "burger-o-clock.webp";
  if (f.startsWith("png-transparent-mcdonalds")) return "mcdonalds.png";
  return f;
}

async function exists(p) {
  try {
    await access(p);
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function download([rel, url]) {
  const dest = join(ROOT, rel);
  if (!FORCE && (await exists(dest))) return "skip";
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 UKMall-Asset-Migration" } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  return "ok";
}

const counts = { ok: 0, skip: 0, fail: 0 };
const failures = [];
const queue = [...manifest];
async function worker() {
  while (queue.length) {
    const item = queue.shift();
    try {
      counts[await download(item)]++;
    } catch (e) {
      counts.fail++;
      failures.push(`${item[0]}  <-  ${item[1]}  (${e.message})`);
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

if (counts.ok || counts.fail) {
  console.log(
    `[assets] UK Mall originals: ${counts.ok} downloaded, ${counts.skip} already present, ${counts.fail} failed.`
  );
}
if (failures.length) {
  console.warn("[assets] Could not download (slots will show 'original image pending'):\n  " + failures.join("\n  "));
}
