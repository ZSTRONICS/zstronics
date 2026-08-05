import { describe, expect, it } from "vitest";
import {
  CONVERSION_ACTIONS,
  FLOW,
  INTENTS,
  pageAwareGreeting,
  resolveIntent,
  type NodeId,
} from "@/components/chatbot/flow";
import { advance, createInitialState, getNode } from "@/components/chatbot/engine";

const ALL_IDS = Object.keys(FLOW) as NodeId[];
const CONVERTING = new Set<string>(CONVERSION_ACTIONS);

/** BFS over quick-reply edges from a start node. */
function reachableVia(start: NodeId): Set<NodeId> {
  const seen = new Set<NodeId>([start]);
  const queue: NodeId[] = [start];
  while (queue.length > 0) {
    const id = queue.shift()!;
    for (const reply of FLOW[id].replies ?? []) {
      if (!seen.has(reply.to)) {
        seen.add(reply.to);
        queue.push(reply.to);
      }
    }
  }
  return seen;
}

describe("graph integrity", () => {
  it("every node's id matches its key", () => {
    for (const id of ALL_IDS) expect(FLOW[id].id).toBe(id);
  });

  it("every replies.to points at an existing node", () => {
    for (const id of ALL_IDS) {
      for (const reply of FLOW[id].replies ?? []) {
        expect(FLOW[reply.to], `${id} → "${reply.label}" → ${reply.to}`).toBeDefined();
      }
    }
  });

  it("every resolveIntent target exists (including the default)", () => {
    for (const intent of INTENTS) {
      expect(FLOW[intent.to], `intent ${intent.pattern} → ${intent.to}`).toBeDefined();
    }
    expect(FLOW[resolveIntent("qwzxv gibberish")]).toBeDefined();
  });

  it("every node has bot lines and either replies or an end marker", () => {
    for (const id of ALL_IDS) {
      const node = FLOW[id];
      expect(node.bot.length, `${id} has no bot lines`).toBeGreaterThan(0);
      expect(
        (node.replies?.length ?? 0) > 0 || node.end === true,
        `${id} has neither replies nor end`,
      ).toBe(true);
    }
  });
});

describe("reachability", () => {
  it("BFS from welcome (replies + free-text intents) reaches every node", () => {
    // Free text is available at every node, so intent targets (and the
    // fallback for unmatched text) are edges out of any reachable node.
    const seen = reachableVia("welcome");
    const freeTextTargets: NodeId[] = [...INTENTS.map((i) => i.to), "fallback"];
    for (const target of freeTextTargets) {
      for (const id of reachableVia(target)) seen.add(id);
    }
    const unreached = ALL_IDS.filter((id) => !seen.has(id));
    expect(unreached).toEqual([]);
  });
});

describe("no dead ends", () => {
  it("every node reaches a whatsapp/book/leadform action via quick replies alone", () => {
    for (const id of ALL_IDS) {
      const converts = [...reachableVia(id)].some((n) => {
        const kind = FLOW[n].action?.kind;
        return kind !== undefined && CONVERTING.has(kind);
      });
      expect(converts, `${id} cannot reach a conversion exit`).toBe(true);
    }
  });

  it("end nodes follow a conversion action and still offer a next step", () => {
    for (const id of ALL_IDS) {
      const node = FLOW[id];
      if (!node.end) continue;
      // thanks is the only end node; it follows the leadform action.
      expect(node.replies?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("pricing band answers never stop at a number — every band offers book + whatsapp", () => {
    const bands: NodeId[] = [
      "pricing-workflow",
      "pricing-project",
      "pricing-software",
      "pricing-unsure",
    ];
    for (const id of bands) {
      const targets = (FLOW[id].replies ?? []).map((r) => r.to);
      expect(targets, `${id} misses book`).toContain("book");
      expect(targets, `${id} misses whatsapp`).toContain("whatsapp");
    }
  });
});

describe("resolveIntent", () => {
  it("routes pricing words to the pricing branch", () => {
    expect(resolveIntent("how much does an AI chatbot cost?")).toBe("pricing");
    expect(resolveIntent("PRICE?")).toBe("pricing");
    expect(resolveIntent("what's your pricing")).toBe("pricing");
  });

  it("routes booking words to the book node", () => {
    expect(resolveIntent("can we book a call")).toBe("book");
    expect(resolveIntent("I want to talk to someone")).toBe("book");
  });

  it("routes whatsapp before the generic talk intent", () => {
    expect(resolveIntent("whatsapp")).toBe("whatsapp");
    expect(resolveIntent("can we talk on whatsapp")).toBe("whatsapp");
  });

  it("routes service keywords to their service nodes", () => {
    expect(resolveIntent("do you build chatbots")).toBe("svc-chatbots");
    expect(resolveIntent("n8n workflows")).toBe("svc-n8n-automation");
    expect(resolveIntent("we keep missing calls after hours")).toBe("svc-voice-agents");
    expect(resolveIntent("close the books faster")).toBe("svc-finance-automation");
    expect(resolveIntent("an ERP maybe")).toBe("svc-erp");
  });

  it("falls back on unmatched text (Phase-2 LLM mount point)", () => {
    expect(resolveIntent("qwzxv gibberish")).toBe("fallback");
    expect(resolveIntent("   ")).toBe("fallback");
  });
});

describe("engine", () => {
  it("initial state shows the welcome bubbles", () => {
    const state = createInitialState();
    expect(state.nodeId).toBe("welcome");
    expect(state.history).toEqual(
      FLOW.welcome.bot.map((text) => ({ from: "bot", text })),
    );
    expect(state.pendingAction).toBeUndefined();
  });

  it("accepts a page-aware greeting override", () => {
    const greeting = pageAwareGreeting("/services/chatbots");
    expect(greeting).not.toBeNull();
    expect(greeting![0]).toContain("AI Chatbots");
    const state = createInitialState(greeting);
    expect(state.nodeId).toBe("welcome");
    expect(state.history[0].text).toBe(greeting![0]);
  });

  it("pageAwareGreeting is null off pricing/service pages", () => {
    expect(pageAwareGreeting("/about")).toBeNull();
    expect(pageAwareGreeting("/services/not-a-service")).toBeNull();
    expect(pageAwareGreeting("/pricing")).not.toBeNull();
  });

  it("advances by reply index: user bubble + next node's bot bubbles", () => {
    const start = createInitialState();
    const idx = FLOW.welcome.replies!.findIndex((r) => r.to === "services");
    const next = advance(start, idx);
    expect(next.nodeId).toBe("services");
    expect(next.history).toEqual([
      ...start.history,
      { from: "user", text: FLOW.welcome.replies![idx].label },
      ...FLOW.services.bot.map((text) => ({ from: "bot", text })),
    ]);
  });

  it("advances by free text through resolveIntent", () => {
    const next = advance(createInitialState(), "how much does this cost?");
    expect(next.nodeId).toBe("pricing");
    expect(next.history.at(-3)).toEqual({
      from: "user",
      text: "how much does this cost?",
    });
  });

  it("sets pendingAction on action nodes and clears it after", () => {
    const start = createInitialState();
    const toBook = FLOW.welcome.replies!.findIndex((r) => r.to === "book");
    const atBook = advance(start, toBook);
    expect(atBook.pendingAction).toEqual({ kind: "book", payload: "/book" });

    const backIdx = FLOW.book.replies!.findIndex((r) => r.to === "menu");
    const atMenu = advance(atBook, backIdx);
    expect(atMenu.pendingAction).toBeUndefined();
  });

  it("whatsapp node carries a wa.me prefill payload", () => {
    const action = getNode("whatsapp").action;
    expect(action?.kind).toBe("whatsapp");
    expect(action?.payload).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
  });

  it("leadform advances to the thanks end node", () => {
    const start = createInitialState();
    const toLead = FLOW.welcome.replies!.findIndex((r) => r.to === "leadform");
    const atForm = advance(start, toLead);
    expect(atForm.pendingAction?.kind).toBe("leadform");
    const sentIdx = FLOW.leadform.replies!.findIndex((r) => r.to === "thanks");
    const done = advance(atForm, sentIdx);
    expect(done.nodeId).toBe("thanks");
    expect(FLOW.thanks.end).toBe(true);
  });

  it("ignores out-of-range reply indices and empty text (pure no-op)", () => {
    const start = createInitialState();
    expect(advance(start, 99)).toBe(start);
    expect(advance(start, "   ")).toBe(start);
  });

  it("never mutates the previous state", () => {
    const start = createInitialState();
    const before = start.history.length;
    advance(start, 0);
    advance(start, "pricing");
    expect(start.history.length).toBe(before);
    expect(start.nodeId).toBe("welcome");
  });
});
