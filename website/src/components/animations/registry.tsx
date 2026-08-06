import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { AnimationKey } from "@/content/services/types";

export interface ServiceAnimationProps {
  animation: AnimationKey;
  variant?: "full" | "compact";
  className?: string;
}

type AnimationComponentProps = {
  variant?: "full" | "compact";
  className?: string;
};

const AnimationComponents: Record<
  AnimationKey,
  ComponentType<AnimationComponentProps>
> = {
  workflow: dynamic(() => import("@/components/animations/workflow")),
  email: dynamic(() => import("@/components/animations/email")),
  agents: dynamic(() => import("@/components/animations/agents")),
  brain: dynamic(() => import("@/components/animations/brain")),
  devops: dynamic(() => import("@/components/animations/devops")),
  voice: dynamic(() => import("@/components/animations/voice")),
  funnel: dynamic(() => import("@/components/animations/funnel")),
  pnl: dynamic(() => import("@/components/animations/pnl")),
  chatbot: dynamic(() => import("@/components/animations/chatbot")),
  terminal: dynamic(() => import("@/components/animations/terminal")),
  grafana: dynamic(() => import("@/components/animations/grafana")),
  dogfood: dynamic(() => import("@/components/animations/dogfood")),
};

export function ServiceAnimation({
  animation,
  variant = "full",
  className,
}: ServiceAnimationProps) {
  const Component = AnimationComponents[animation];
  return <Component variant={variant} className={className} />;
}
