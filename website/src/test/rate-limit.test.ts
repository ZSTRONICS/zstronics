import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, resetRateLimiter } from "@/lib/rate-limit";

describe("sliding-window rate limiter", () => {
  beforeEach(() => resetRateLimiter());

  it("allows up to max within the window", () => {
    const t = 1_000_000;
    expect(rateLimit("a", 3, 60_000, t).allowed).toBe(true);
    expect(rateLimit("a", 3, 60_000, t + 1).allowed).toBe(true);
    expect(rateLimit("a", 3, 60_000, t + 2).allowed).toBe(true);
    expect(rateLimit("a", 3, 60_000, t + 3).allowed).toBe(false);
  });

  it("frees slots as the window slides", () => {
    const t = 1_000_000;
    rateLimit("b", 2, 60_000, t);
    rateLimit("b", 2, 60_000, t + 30_000);
    expect(rateLimit("b", 2, 60_000, t + 45_000).allowed).toBe(false);
    // first hit expired
    expect(rateLimit("b", 2, 60_000, t + 61_000).allowed).toBe(true);
  });

  it("isolates keys", () => {
    const t = 1_000_000;
    rateLimit("c", 1, 60_000, t);
    expect(rateLimit("c", 1, 60_000, t + 1).allowed).toBe(false);
    expect(rateLimit("d", 1, 60_000, t + 1).allowed).toBe(true);
  });
});
