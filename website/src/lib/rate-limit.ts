/**
 * In-memory sliding-window rate limiter.
 * Adequate for a single-instance deploy; when moving to serverless/multi-
 * instance, set UPSTASH_REDIS_REST_URL and swap the store behind the same
 * interface (the call sites never change).
 */
interface Window {
  hits: number[];
}

const store = new Map<string, Window>();
let lastSweep = 0;

function sweep(now: number, windowMs: number) {
  if (now - lastSweep < windowMs) return;
  lastSweep = now;
  for (const [key, w] of store) {
    w.hits = w.hits.filter((t) => now - t < windowMs);
    if (w.hits.length === 0) store.delete(key);
  }
}

export function rateLimit(
  key: string,
  max: number,
  windowMs: number,
  now: number = Date.now(),
): { allowed: boolean; remaining: number } {
  sweep(now, windowMs);
  const w = store.get(key) ?? { hits: [] };
  w.hits = w.hits.filter((t) => now - t < windowMs);
  if (w.hits.length >= max) {
    store.set(key, w);
    return { allowed: false, remaining: 0 };
  }
  w.hits.push(now);
  store.set(key, w);
  return { allowed: true, remaining: max - w.hits.length };
}

/** test hook */
export function resetRateLimiter() {
  store.clear();
  lastSweep = 0;
}
