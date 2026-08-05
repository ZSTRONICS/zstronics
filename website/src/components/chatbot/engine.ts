/**
 * ZS Assistant — the conversation engine.
 *
 * Pure functions over the flow graph: no React, no DOM, no side effects.
 * The widget owns rendering and performs `pendingAction` (open WhatsApp,
 * Cal.com popup, inline lead form, page link); the engine only computes
 * the next state. Persist `ChatState` in sessionStorage as-is — it is
 * plain serializable data.
 */

import {
  FLOW,
  resolveIntent,
  type FlowAction,
  type FlowNode,
  type NodeId,
} from "@/components/chatbot/flow";

export interface ChatMessage {
  from: "bot" | "user";
  text: string;
}

export interface ChatState {
  nodeId: NodeId;
  history: ChatMessage[];
  /** Side effect the widget must perform for the current node, if any. */
  pendingAction?: FlowAction;
}

/** Look up a node; throws on an id that is not in the graph. */
export function getNode(id: NodeId): FlowNode {
  const node = FLOW[id];
  if (!node) throw new Error(`ZS Assistant: unknown flow node "${id}"`);
  return node;
}

/**
 * Fresh conversation at the welcome node. Pass the result of
 * pageAwareGreeting(pathname) to replace the generic opener.
 */
export function createInitialState(greeting?: string[] | null): ChatState {
  const welcome = getNode("welcome");
  const lines = greeting && greeting.length > 0 ? greeting : welcome.bot;
  return {
    nodeId: "welcome",
    history: lines.map((text) => ({ from: "bot" as const, text })),
    pendingAction: welcome.action,
  };
}

/**
 * Advance the conversation.
 *
 * - `input: number` — index into the current node's replies (quick-reply tap).
 *   Out-of-range or missing replies return the state unchanged (no-op).
 * - `input: string` — free text, routed through resolveIntent(). Empty or
 *   whitespace-only text is a no-op.
 *
 * Returns a NEW state; never mutates the argument.
 */
export function advance(state: ChatState, input: number | string): ChatState {
  const current = getNode(state.nodeId);

  let userText: string;
  let nextId: NodeId;

  if (typeof input === "number") {
    const reply = current.replies?.[input];
    if (!reply) return state;
    userText = reply.label;
    nextId = reply.to;
  } else {
    const text = input.trim();
    if (!text) return state;
    userText = text;
    nextId = resolveIntent(text);
  }

  const next = getNode(nextId);
  return {
    nodeId: nextId,
    history: [
      ...state.history,
      { from: "user" as const, text: userText },
      ...next.bot.map((text) => ({ from: "bot" as const, text })),
    ],
    pendingAction: next.action,
  };
}
