export async function resolveImageSource(imageUrl: string): Promise<string> {
  // Vercel Blob URLs are publicly accessible, pass them through directly.
  // Local /uploads/ paths are no longer used.
  return imageUrl;
}
