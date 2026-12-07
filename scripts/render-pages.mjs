import fs from "node:fs";
import path from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import sharp from "sharp";

const PDF_PATH =
  "C:\\Users\\DELL\\.gemini\\antigravity\\brain\\e7e2d083-3fef-484b-aab4-272346871a5c\\.user_uploaded\\media_1796618266375_7363493a.pdf";

const OUT_PAGES_DIR = path.join(
  process.cwd(),
  "public",
  "projects",
  "project-1",
  "pages"
);

fs.mkdirSync(OUT_PAGES_DIR, { recursive: true });

class NodeCanvasFactory {
  create(width, height) {
    const canvas = createCanvas(width, height);
    const context = canvas.getContext("2d");
    return { canvas, context };
  }
  reset(canvasAndContext, width, height) {
    canvasAndContext.canvas.width = width;
    canvasAndContext.canvas.height = height;
  }
  destroy(canvasAndContext) {
    canvasAndContext.canvas.width = 0;
    canvasAndContext.canvas.height = 0;
    canvasAndContext.canvas = null;
    canvasAndContext.context = null;
  }
}

async function main() {
  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const loadingTask = pdfjsLib.getDocument({
    data,
    useSystemFonts: true,
    disableFontFace: false,
  });
  const pdf = await loadingTask.promise;
  console.log(`Total pages: ${pdf.numPages}`);

  const canvasFactory = new NodeCanvasFactory();

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const baseViewport = page.getViewport({ scale: 1.0 });
    // Target ~2400px width for crisp floor plans and architectural details
    const scale = 2400 / baseViewport.width;
    const viewport = page.getViewport({ scale });

    const width = Math.round(viewport.width);
    const height = Math.round(viewport.height);
    const { canvas, context } = canvasFactory.create(width, height);

    await page.render({
      canvasContext: context,
      viewport,
      canvasFactory,
    }).promise;

    const pngBuffer = canvas.toBuffer("image/png");
    const padded = String(pageNum).padStart(2, "0");
    const webpPath = path.join(OUT_PAGES_DIR, `page-${padded}.webp`);

    await sharp(pngBuffer).webp({ quality: 92 }).toFile(webpPath);

    if (pageNum === 1) {
      console.log(
        `Base viewport: ${baseViewport.width}x${baseViewport.height}, Rendered: ${width}x${height}`
      );
    }
    console.log(`Rendered page ${padded}/${pdf.numPages}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
