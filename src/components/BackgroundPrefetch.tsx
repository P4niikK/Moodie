"use client";
import { useEffect } from "react";
import { CRITICAL_IMAGES, DEFERRED_IMAGES, onIdle, preloadImage } from "@/lib/preload";

/**
 * Mounts silently and prefetches every image asset on the landing in
 * idle frames after first paint. Critical images already loaded during
 * the IntroSplash hit the browser cache, so re-requesting them here is
 * effectively a no-op.
 */
export default function BackgroundPrefetch() {
  useEffect(() => {
    const urls = [...CRITICAL_IMAGES, ...DEFERRED_IMAGES];
    const queue = [...urls];

    let cancelled = false;
    const cancelers: Array<() => void> = [];

    const pump = () => {
      if (cancelled) return;
      // Process up to 3 images per idle frame to avoid clogging
      let batch = 0;
      while (batch < 3 && queue.length) {
        const src = queue.shift();
        if (src) preloadImage(src);
        batch += 1;
      }
      if (queue.length) {
        const cancel = onIdle(pump, 1500);
        cancelers.push(cancel);
      }
    };

    // Kick off after a short delay so we don't compete with hero's first paint
    const t = window.setTimeout(() => {
      const cancel = onIdle(pump, 2000);
      cancelers.push(cancel);
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(t);
      cancelers.forEach((c) => c());
    };
  }, []);

  return null;
}
