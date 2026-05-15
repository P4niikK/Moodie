import { products } from "./products";

/**
 * Image URLs that appear above-the-fold or immediately after the hero.
 * Loaded during the IntroSplash. Must finish before splash exits.
 */
export const CRITICAL_IMAGES: string[] = [
  // Hero — 10 pouches + 10 backgrounds
  ...products.map((p) => p.pouch),
  ...products.map((p) => p.background)
];

/**
 * Image URLs used in lower sections of the landing + product detail pages.
 * Continued prefetch in the background after splash closes.
 */
export const DEFERRED_IMAGES: string[] = products.flatMap((p) =>
  // Gallery has 4 photos per product; the first one is the same as p.pouch
  // (already in CRITICAL_IMAGES), so we add only the 3 additional ones.
  p.gallery.slice(1).map((g) => g.src)
);

/**
 * Preload a single image. Resolves once loaded (or errored).
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

/**
 * Preload an array of images. Reports progress via callback.
 */
export function preloadAll(
  urls: string[],
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  let loaded = 0;
  const total = urls.length;
  if (total === 0) {
    onProgress?.(0, 0);
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    urls.forEach((src) => {
      const img = new window.Image();
      const done = () => {
        loaded += 1;
        onProgress?.(loaded, total);
        if (loaded >= total) resolve();
      };
      img.onload = done;
      img.onerror = done;
      img.src = src;
    });
  });
}

/**
 * Schedule a callback in browser idle time, with a fallback for browsers
 * that don't support requestIdleCallback (Safari < 16, some mobile).
 */
export function onIdle(cb: () => void, timeout = 2000): () => void {
  if (typeof window === "undefined") return () => {};
  const w = window as any;
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const t = window.setTimeout(cb, 1);
  return () => window.clearTimeout(t);
}
