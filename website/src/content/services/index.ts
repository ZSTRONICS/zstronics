import type { ServiceContent } from "./types";
import n8nAutomation from "./n8n-automation";
import emailAutomation from "./email-automation";
import sopAutomation from "./sop-automation";
import financeAutomation from "./finance-automation";
import chatbots from "./chatbots";
import voiceAgents from "./voice-agents";
import leadGen from "./lead-gen";
import companyBrain from "./company-brain";
import rag from "./rag";
import aiAgents from "./ai-agents";
import aiPod from "./ai-pod";
import customSoftware from "./custom-software";
import erp from "./erp";
import devops from "./devops";
import businessWebsites from "./business-websites";

/** Registry order = display order within clusters (nav model in site.ts). */
export const services: ServiceContent[] = [
  n8nAutomation,
  emailAutomation,
  sopAutomation,
  financeAutomation,
  chatbots,
  voiceAgents,
  leadGen,
  companyBrain,
  rag,
  aiAgents,
  aiPod,
  customSoftware,
  erp,
  devops,
  businessWebsites,
];

export function getService(slug: string): ServiceContent | undefined {
  return services.find((s) => s.slug === slug);
}

export function servicesByCluster(cluster: ServiceContent["cluster"]): ServiceContent[] {
  return services.filter((s) => s.cluster === cluster);
}

export type { ServiceContent } from "./types";
