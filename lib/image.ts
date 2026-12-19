import fs from "fs/promises";
import path from "path";

const mimeTypes: Record<string, string> = {
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function resolveImageSource(imageUrl: string): Promise<string> {
  if (!imageUrl.startsWith("/uploads/")) return imageUrl;

  const filename = path.basename(imageUrl);
  const filePath = path.join(process.cwd(), "public", "uploads", filename);
  const data = await fs.readFile(filePath);
  const mimeType = mimeTypes[path.extname(filename).toLowerCase()] ?? "image/jpeg";
  return `data:${mimeType};base64,${data.toString("base64")}`;
}
