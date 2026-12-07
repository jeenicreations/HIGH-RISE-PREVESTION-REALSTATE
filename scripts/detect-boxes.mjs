import path from "node:path";
import sharp from "sharp";

const PAGES_DIR = path.join(
  process.cwd(),
  "public",
  "projects",
  "project-1",
  "pages"
);

async function getRaw(pageNum) {
  const padded = String(pageNum).padStart(2, "0");
  const filePath = path.join(PAGES_DIR, `page-${padded}.webp`);
  const { data, info } = await sharp(filePath)
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, channels: info.channels };
}

function getPixel(data, width, channels, x, y) {
  const idx = (y * width + x) * channels;
  return [data[idx], data[idx + 1], data[idx + 2]];
}

function colorDist(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
}

// Find bounding box of non-background pixels inside a search region
function findBox(img, bgColor, x0, y0, x1, y1, threshold = 25) {
  let minX = x1, minY = y1, maxX = x0, maxY = y0;
  let found = false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const px = getPixel(img.data, img.width, img.channels, x, y);
      if (colorDist(px, bgColor) > threshold) {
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

// Find white card bounding box (RGB > 250) on ivory background (approx 247,244,237)
function findWhiteCard(img, x0, y0, x1, y1) {
  let minX = x1, minY = y1, maxX = x0, maxY = y0;
  let found = false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const [r, g, b] = getPixel(img.data, img.width, img.channels, x, y);
      if (r >= 252 && g >= 252 && b >= 252) {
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
  // Check page 2 map
  const p2 = await getRaw(2);
  const bg2 = getPixel(p2.data, p2.width, p2.channels, 50, 50);
  console.log("Page 2 bg:", bg2, "Map box:", findBox(p2, bg2, 100, 320, 1320, 1180, 30));

  // Check page 4 master plan
  const p4 = await getRaw(4);
  const bg4 = getPixel(p4.data, p4.width, p4.channels, 50, 50);
  console.log("Page 4 bg:", bg4, "Master plan box:", findBox(p4, bg4, 1200, 30, 2320, 1260, 25));

  // Check page 7 lobby render
  const p7 = await getRaw(7);
  const bg7 = getPixel(p7.data, p7.width, p7.channels, 50, 50);
  console.log("Page 7 Lobby box:", findBox(p7, bg7, 100, 260, 1120, 960, 25));

  // Check page 9 stilt render
  const p9 = await getRaw(9);
  const bg9 = getPixel(p9.data, p9.width, p9.channels, 50, 50);
  console.log("Page 9 bg:", bg9, "Stilt render box:", findBox(p9, bg9, 100, 250, 2300, 860, 25));

  // Check page 12 compass
  const p12 = await getRaw(12);
  const bg12 = getPixel(p12.data, p12.width, p12.channels, 50, 50);
  console.log("Page 12 Compass box:", findBox(p12, bg12, 100, 200, 900, 1050, 20));

  // Check page 13 elevation render
  const p13 = await getRaw(13);
  const bg13 = getPixel(p13.data, p13.width, p13.channels, 50, 50);
  console.log("Page 13 Elevation box:", findBox(p13, bg13, 30, 280, 1220, 920, 25));

  // Check floor plan white cards & key plans on pages 15 and 28
  for (const p of [15, 22, 28, 34]) {
    const img = await getRaw(p);
    const bg = getPixel(img.data, img.width, img.channels, 50, 50);
    const fpCard = findWhiteCard(img, 100, 60, 1550, 1150);
    const keyPlan = findBox(img, bg, 1520, 620, 1950, 1150, 20);
    console.log(`Page ${p} bg=${bg} fpCard=${JSON.stringify(fpCard)} keyPlan=${JSON.stringify(keyPlan)}`);
  }

  // Check page 38 landscape (2 images)
  const p38 = await getRaw(38);
  const bg38 = getPixel(p38.data, p38.width, p38.channels, 50, 50);
  console.log("Page 38 Left:", findBox(p38, bg38, 100, 280, 1000, 1080, 25));
  console.log("Page 38 Right:", findBox(p38, bg38, 1000, 280, 2300, 1080, 25));

  // Check page 39 landscape (3 images)
  const p39 = await getRaw(39);
  const bg39 = getPixel(p39.data, p39.width, p39.channels, 50, 50);
  console.log("Page 39 Left:", findBox(p39, bg39, 100, 280, 840, 1080, 25));
  console.log("Page 39 Center:", findBox(p39, bg39, 840, 280, 1560, 1080, 25));
  console.log("Page 39 Right:", findBox(p39, bg39, 1560, 280, 2300, 1080, 25));
}

main().catch(console.error);
