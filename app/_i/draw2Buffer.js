import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

GlobalFonts.registerFromPath(
  resolvePath(__dirname, "./iansui/Iansui-Regular.ttf"),
  "Iansui"
);

export async function draw2Buffer(image, title, text) {
  // Canvas settings
  const width = 800;
  const height = 600;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Fill background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Load and draw header image
  const logo = await loadImage(image);
  ctx.drawImage(logo, 0, 0, width, 150);

  // Title text
  ctx.font = "bold 36px Iansui";
  ctx.fillStyle = "#000000";
  ctx.fillText(title, 50, 200);

  // Body text
  ctx.font = "24px Iansui";
  ctx.fillStyle = "#333333";
  ctx.fillText(text, 50, 250, width - 100); // Wrapping text

  // Convert canvas to image
  return canvas.toBuffer("image/png");
}
