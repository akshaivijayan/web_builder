export function toQuerySeed(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function unsplashSourceUrl(query: string, width = 1600, height = 900): string {
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}`;
}

export function picsumFallbackUrl(seed: string, width = 1600, height = 900): string {
  const safeSeed = toQuerySeed(seed) || "promptsite";
  return `https://picsum.photos/seed/${safeSeed}/${width}/${height}`;
}
