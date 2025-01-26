import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

GlobalFonts.registerFromPath(
  resolvePath(__dirname, "./iansui/Iansui-Regular.ttf"),
  "Iansui"
);

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let isFirst = true;
  let line = "";

  function alreadyExceeds(segment) {
    const { width: testWidth } = ctx.measureText(line + segment + " ");
    return maxWidth < testWidth && !isFirst;
  }
  for (const segment of text.split(" ")) {
    if (alreadyExceeds(segment)) {
      ctx.fillText(line, x, y);
      line = segment + " ";
      y += lineHeight;
    } else if (/\n$/.test(segment)) {
      ctx.fillText(line + segment, x, y);
      line = "";
      y += lineHeight;
    } else {
      line = line + segment + " ";
    }
    isFirst = false;
  }
  ctx.fillText(line, x, y);
}

export async function draw2Buffer(image, title, text) {
  // Canvas settings
  const width = 1200;
  const height = 630;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Fill background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Load and draw header image
  const logo = await loadImage(image);
  ctx.drawImage(logo, 130, 470, 950, 120);

  // Title text
  ctx.font = "bold 84px Iansui";
  ctx.fillStyle = "#000000";
  wrapText(ctx, title, 60, 100, 1080, 100);

  // Body text
  ctx.font = "36px Iansui";
  ctx.fillStyle = "#333333";
  wrapText(ctx, text, 40, 200, 1120, 50);

  // Convert canvas to image
  return canvas.toBuffer("image/png");
}
