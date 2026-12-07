import fs from "node:fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const PDF_PATH =
  "C:\\Users\\DELL\\.gemini\\antigravity\\brain\\e7e2d083-3fef-484b-aab4-272346871a5c\\.user_uploaded\\media_1796618266375_7363493a.pdf";

async function main() {
  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  for (const p of [1, 2, 4, 7, 9, 13, 15, 38, 39]) {
    const page = await pdf.getPage(p);
    const ops = await page.getOperatorList();
    const text = await page.getTextContent();
    const imgOps = ops.fnArray.filter(
      (fn) =>
        fn === pdfjsLib.OPS.paintImageXObject ||
        fn === pdfjsLib.OPS.paintInlineImageXObject ||
        fn === pdfjsLib.OPS.paintImageMaskXObject
    );
    console.log(
      `Page ${p}: total ops=${ops.fnArray.length}, imageOps=${imgOps.length}, textItems=${text.items.length}`
    );
  }
}

main().catch(console.error);
