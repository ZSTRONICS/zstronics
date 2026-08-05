import { describe, expect, it } from "vitest";
import {
  JsonLd,
  blogPostingGraph,
  breadcrumbGraph,
  orgGraph,
  serializeJsonLd,
  serviceGraph,
} from "@/lib/seo/jsonld";
import { site } from "@/config/site";
import type { ServiceContent } from "@/content/services/types";

/** Minimal but fully-typed ServiceContent fixture. */
const fixture: ServiceContent = {
  slug: "chatbots",
  name: "AI Chatbots",
  navLabel: "AI Chatbots",
  cluster: "talk-to-customers",
  heroH1: "AI chatbots that qualify leads",
  heroSub: "Scripted-first, LLM only when it earns its keep.",
  animation: "chatbot",
  problem: { heading: "The problem", body: ["Leads wait hours for a reply."] },
  build: {
    heading: "What we build",
    items: [
      {
        title: "Website bot",
        body: "Decision-tree bot with quick replies.",
        tools: ["Next.js"],
      },
    ],
  },
  roiMath: { line: "10 hrs/week saved", note: "based on 200 chats/mo" },
  process: [{ step: "Audit", deliverable: "Flow map", week: "Week 1" }],
  faq: [
    { q: "How much does a chatbot cost?", a: "Bands from $2k, fixed quote after audit." },
    { q: "How long does it take?", a: "2\u20134 weeks from kickoff to launch." },
    { q: "Do you use an LLM?", a: "Only when rules stop being enough." },
  ],
  cta: { primary: "Book a call", secondary: "WhatsApp us" },
  meta: {
    title: "AI Chatbots",
    description: "Custom AI chatbots for lead qualification and support.",
  },
};

type Node = { "@type": string; [key: string]: unknown };

function findNode(graph: { "@graph": Node[] }, type: string): Node | undefined {
  return graph["@graph"].find((n) => n["@type"] === type);
}

describe("orgGraph", () => {
  it("uses stable @ids and cross-references publisher", () => {
    const first = orgGraph();
    const second = orgGraph();
    const org = findNode(first, "Organization");
    const web = findNode(first, "WebSite");

    expect(org?.["@id"]).toBe(`${site.url}/#org`);
    expect(web?.["@id"]).toBe(`${site.url}/#website`);
    // stable across calls
    expect(findNode(second, "Organization")?.["@id"]).toBe(org?.["@id"]);
    expect(findNode(second, "WebSite")?.["@id"]).toBe(web?.["@id"]);
    // WebSite points back at the Organization anchor
    expect(web?.publisher).toEqual({ "@id": `${site.url}/#org` });
  });

  it("has NO address and NO telephone keys (NAP not yet confirmed)", () => {
    for (const node of orgGraph()["@graph"]) {
      expect(node).not.toHaveProperty("address");
      expect(node).not.toHaveProperty("telephone");
    }
  });
});

describe("serviceGraph", () => {
  const graph = serviceGraph(fixture);

  it("FAQPage mainEntity count equals service.faq length", () => {
    const faqPage = findNode(graph, "FAQPage");
    expect(faqPage).toBeDefined();
    const mainEntity = faqPage?.mainEntity as Node[];
    expect(mainEntity).toHaveLength(fixture.faq.length);
    // markup mirrors the on-page FAQ source verbatim
    expect(mainEntity[0].name).toBe(fixture.faq[0].q);
    expect((mainEntity[0].acceptedAnswer as Node).text).toBe(fixture.faq[0].a);
  });

  it("Service references the Organization anchor as provider", () => {
    const service = findNode(graph, "Service");
    expect(service?.provider).toEqual({ "@id": `${site.url}/#org` });
    expect(service?.url).toBe(`${site.url}/services/${fixture.slug}`);
    expect(service?.description).toBe(fixture.meta.description);
  });

  it("breadcrumb is Home > Services > name, last item without `item`", () => {
    const crumbs = findNode(graph, "BreadcrumbList")?.itemListElement as Node[];
    expect(crumbs.map((c) => c.name)).toEqual(["Home", "Services", fixture.name]);
    expect(crumbs[0].item).toBe(site.url);
    expect(crumbs[1].item).toBe(`${site.url}/services`);
    expect(crumbs[2]).not.toHaveProperty("item");
  });
});

describe("blogPostingGraph", () => {
  it("builds BlogPosting + BreadcrumbList", () => {
    const graph = blogPostingGraph({
      slug: "why-scripted-bots",
      title: "Why we launched with a scripted bot",
      description: "Judgment about when NOT to use an LLM.",
      date: "2026-08-06",
    });
    const post = findNode(graph, "BlogPosting");
    expect(post?.headline).toBe("Why we launched with a scripted bot");
    expect(post?.datePublished).toBe("2026-08-06");
    expect(post?.publisher).toEqual({ "@id": `${site.url}/#org` });
    expect(findNode(graph, "BreadcrumbList")).toBeDefined();
  });
});

describe("breadcrumbGraph", () => {
  it("wraps a BreadcrumbList for arbitrary items", () => {
    const graph = breadcrumbGraph([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]);
    const crumbs = findNode(graph, "BreadcrumbList")?.itemListElement as Node[];
    expect(crumbs).toHaveLength(2);
    expect(crumbs[1].position).toBe(2);
  });
});

describe("script serialization", () => {
  it("escapes < so payloads cannot break out of the script tag", () => {
    const out = serializeJsonLd({ evil: '</script><script>alert(1)</script>' });
    expect(out).not.toContain("<");
    expect(out).toContain("\\u003c/script");
  });

  it("JsonLd component embeds the escaped payload", () => {
    const el = JsonLd({ data: { name: "<b>ZSTronics</b>" } });
    expect(el.type).toBe("script");
    const props = el.props as {
      type: string;
      dangerouslySetInnerHTML: { __html: string };
    };
    expect(props.type).toBe("application/ld+json");
    expect(props.dangerouslySetInnerHTML.__html).not.toContain("<");
    expect(props.dangerouslySetInnerHTML.__html).toContain("\\u003cb>");
  });
});
