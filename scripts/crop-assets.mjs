import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const BASE_DIR = path.join(process.cwd(), "public", "projects", "project-1");
const PAGES_DIR = path.join(BASE_DIR, "pages");
const ASSETS_DIR = path.join(BASE_DIR, "assets");
const FLOOR_PLANS_DIR = path.join(BASE_DIR, "floor-plans");
const KEY_PLANS_DIR = path.join(BASE_DIR, "key-plans");

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.mkdirSync(FLOOR_PLANS_DIR, { recursive: true });
fs.mkdirSync(KEY_PLANS_DIR, { recursive: true });

function pageFile(pageNum) {
  return path.join(PAGES_DIR, `page-${String(pageNum).padStart(2, "0")}.webp`);
}

async function crop(pageNum, rect, outPath, quality = 92) {
  await sharp(pageFile(pageNum))
    .extract({
      left: Math.max(0, Math.round(rect.x)),
      top: Math.max(0, Math.round(rect.y)),
      width: Math.round(rect.w),
      height: Math.round(rect.h),
    })
    .webp({ quality })
    .toFile(outPath);
}

async function getRaw(pageNum) {
  const { data, info } = await sharp(pageFile(pageNum))
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, channels: info.channels };
}

function getPixel(img, x, y) {
  const idx = (y * img.width + x) * img.channels;
  return [img.data[idx], img.data[idx + 1], img.data[idx + 2]];
}

// Find bounding box of white card (R,G,B >= 253) inside region
function findWhiteCard(img, x0, y0, x1, y1) {
  let minX = x1, minY = y1, maxX = x0, maxY = y0;
  let found = false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const [r, g, b] = getPixel(img, x, y);
      if (r >= 253 && g >= 253 && b >= 253) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        found = true;
      }
    }
  }
  return found ? { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 } : null;
}

async function main() {
  // 1. Hero full visual (Page 1)
  await sharp(pageFile(1))
    .webp({ quality: 92 })
    .toFile(path.join(ASSETS_DIR, "hero-page-01.webp"));

  // 2. Location map (Page 2)
  await crop(2, { x: 150, y: 320, w: 1140, h: 805 }, path.join(ASSETS_DIR, "location-map.webp"));

  // 3. Master plan (Page 4) - include North arrow on bottom-left (x=1160..2255)
  await crop(4, { x: 1170, y: 30, w: 1085, h: 1235 }, path.join(ASSETS_DIR, "master-plan.webp"));

  // 4. USP 1: Private Lobby 3D render (Page 7)
  await crop(7, { x: 151, y: 260, w: 959, h: 701 }, path.join(ASSETS_DIR, "usp-private-lobby.webp"));

  // 5. USP 2 & 3: Height & Ground floor cards (Page 8)
  await crop(8, { x: 150, y: 270, w: 1020, h: 630 }, path.join(ASSETS_DIR, "usp-height-comparison.webp"));
  await crop(8, { x: 1210, y: 270, w: 1040, h: 630 }, path.join(ASSETS_DIR, "usp-ground-floor.webp"));

  // 6. USP 4: Vehicle-free stilt render (Page 9)
  await crop(9, { x: 150, y: 250, w: 2100, h: 611 }, path.join(ASSETS_DIR, "usp-vehicle-free-stilt.webp"));

  // 7. USP 6: Low-density floor diagrams (Page 11)
  await crop(11, { x: 150, y: 265, w: 675, h: 675 }, path.join(ASSETS_DIR, "usp-density-4.webp"));
  await crop(11, { x: 860, y: 265, w: 675, h: 675 }, path.join(ASSETS_DIR, "usp-density-6.webp"));
  await crop(11, { x: 1570, y: 265, w: 680, h: 675 }, path.join(ASSETS_DIR, "usp-density-8.webp"));

  // 8. USP 7: Vastu compass (Page 12)
  await crop(12, { x: 165, y: 260, w: 660, h: 710 }, path.join(ASSETS_DIR, "usp-vastu-compass.webp"));

  // 9. Competition elevation render (Page 13)
  await crop(13, { x: 45, y: 285, w: 1176, h: 636 }, path.join(ASSETS_DIR, "competition-elevation.webp"));

  // 10. Landscape Page 38 (2 renders)
  await crop(38, { x: 150, y: 300, w: 840, h: 751 }, path.join(ASSETS_DIR, "landscape-play-1.webp"));
  await crop(38, { x: 1005, y: 300, w: 1245, h: 750 }, path.join(ASSETS_DIR, "landscape-play-2.webp"));

  // 11. Landscape Page 39 (3 renders)
  await crop(39, { x: 150, y: 300, w: 690, h: 750 }, path.join(ASSETS_DIR, "landscape-walk-1.webp"));
  await crop(39, { x: 850, y: 300, w: 710, h: 750 }, path.join(ASSETS_DIR, "landscape-walk-2.webp"));
  await crop(39, { x: 1575, y: 300, w: 675, h: 750 }, path.join(ASSETS_DIR, "landscape-walk-3.webp"));

  // 12. All 22 Floor Plans & Key Plans (Pages 15 - 36)
  for (let p = 15; p <= 36; p++) {
    const img = await getRaw(p);
    // Floor plan white card is on the left side (x: 155..1505, y: 80..1120)
    const fpBox = findWhiteCard(img, 155, 80, 1505, 1120);
    if (!fpBox) {
      throw new Error(`Could not detect floor plan box on page ${p}`);
    }
    const fpRect = {
      x: Math.max(0, fpBox.x - 2),
      y: Math.max(0, fpBox.y - 2),
      w: Math.min(1507 - Math.max(0, fpBox.x - 2), fpBox.w + 4),
      h: Math.min(img.height - Math.max(0, fpBox.y - 2), fpBox.h + 4),
    };
    await crop(p, fpRect, path.join(FLOOR_PLANS_DIR, `plan-p${p}.webp`), 94);

    // Key plan white card is on bottom-right (x: 1545..1846, y: 615..1070)
    const kpBox = findWhiteCard(img, 1545, 615, 1846, 1070);
    if (!kpBox) {
      throw new Error(`Could not detect key plan box on page ${p}`);
    }
    const kpRect = {
      x: Math.max(0, kpBox.x - 2),
      y: Math.max(0, kpBox.y - 2),
      w: Math.min(1848 - Math.max(0, kpBox.x - 2), kpBox.w + 4),
      h: Math.min(img.height - Math.max(0, kpBox.y - 2), kpBox.h + 4),
    };
    await crop(p, kpRect, path.join(KEY_PLANS_DIR, `key-p${p}.webp`), 92);

    console.log(
      `Page ${p}: floorPlan=${fpRect.w}x${fpRect.h} @ (${fpRect.x},${fpRect.y}) | keyPlan=${kpRect.w}x${kpRect.h} @ (${kpRect.x},${kpRect.y})`
    );
  }

  console.log("All visual assets cropped successfully!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
