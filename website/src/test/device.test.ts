import { describe, expect, it } from "vitest";
import { isPhone } from "@/lib/device";

const UA = {
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  ipad: "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  pixel:
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36",
  androidTablet:
    "Mozilla/5.0 (Linux; Android 14; SM-X910) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  desktopChrome:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
};

describe("isPhone (dynamic-serving gate)", () => {
  it("routes iPhone to mobile", () => expect(isPhone(UA.iphone)).toBe(true));
  it("routes Android phone to mobile", () => expect(isPhone(UA.pixel)).toBe(true));
  it("keeps iPad on desktop", () => expect(isPhone(UA.ipad)).toBe(false));
  it("keeps Android tablet on desktop", () => expect(isPhone(UA.androidTablet)).toBe(false));
  it("keeps desktop on desktop", () => expect(isPhone(UA.desktopChrome)).toBe(false));
  it("treats missing UA as desktop", () => expect(isPhone(null)).toBe(false));
});
