import { describe, expect, it } from "vitest";
import {
  LeadSchema,
  isNurtureOnly,
  passesBotChecks,
  sanitizeLead,
} from "@/lib/leads/schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@company.com",
  source: "audit" as const,
  website: "" as const,
  startedAt: 1_000_000,
};

describe("LeadSchema", () => {
  it("accepts a minimal valid lead", () => {
    expect(LeadSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects bad email", () => {
    expect(LeadSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
  });
  it("rejects unknown service slug", () => {
    expect(LeadSchema.safeParse({ ...valid, service: "seo-magic" }).success).toBe(false);
  });
  it("rejects unknown budget band", () => {
    expect(LeadSchema.safeParse({ ...valid, budget: "1M" }).success).toBe(false);
  });
});

describe("bot checks", () => {
  it("fails filled honeypot", () => {
    expect(
      passesBotChecks({ website: "https://spam.example" as never, startedAt: 0 }, 10_000),
    ).toBe(false);
  });
  it("fails sub-3s fill (time trap)", () => {
    expect(passesBotChecks({ website: "", startedAt: 8_000 }, 10_000)).toBe(false);
  });
  it("passes honest submit", () => {
    expect(passesBotChecks({ website: "", startedAt: 1_000 }, 10_000)).toBe(true);
  });
});

describe("sanitizeLead (header-injection defense)", () => {
  it("strips CR/LF from strings", () => {
    const out = sanitizeLead({ ...valid, name: "Eve\r\nBcc: everyone@corp.com" });
    expect(out.name).toBe("Eve Bcc: everyone@corp.com");
  });
  it("strips CR/LF inside arrays", () => {
    const out = sanitizeLead({ ...valid, stack: ["Slack\r\nX", "HubSpot"] });
    expect(out.stack).toEqual(["Slack X", "HubSpot"]);
  });
});

describe("nurture routing", () => {
  it("routes <1k + exploring to nurture", () => {
    expect(isNurtureOnly({ budget: "<1k", timeline: "just exploring" })).toBe(true);
  });
  it("books everyone else", () => {
    expect(isNurtureOnly({ budget: "3-10k", timeline: "this quarter" })).toBe(false);
    expect(isNurtureOnly({ budget: "<1k", timeline: "asap" })).toBe(false);
  });
});
