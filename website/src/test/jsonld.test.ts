import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import type { ServiceContent } from "@/content/services/types";
import {
  JsonLd,
  blogPostingGraph,
  breadcrumbGraph,
  orgGraph,
  serializeJsonLd,
  serviceGraph,
} from "@/lib/seo/jsonld";

type Node = Record<string, unknown>;

function nodeOfType(graph: { "@graph": Node[] }, type: string): Node {
  const node = graph["@graph"].find((n) => n["@type"] === type);
  if (!node) throw new Error(`no node of @type ${type}`);
  return node;
}

/** Minimal but fully-typed ServiceContent fixture. */
const fixture: ServiceContent = {
  slug: "chatbots",
  name: "AI Chatbots",
  navLabel: "AI Chatbots",
  cluster: "talk-to-customers",
  heroH1: "Chatbots that resolve 70% of tickets",
  heroSub: "Scripted flows plus retrieval over your docs.",
  animation: "chatbot",
  problem: { heading: "The problem", body: ["Support queues grow."] },
  build: {
    heading: "What we build",
    items: [{ title: "Website bot", body: "Answers from your docs.", tools: ["n8n"] }],
  },
  roiMath: { line: "10 hrs/week saved", note: "At loaded cost." },
  process: [{ step: "Audit", deliverable: "Blueprint doc", week: "Week 1" }],
  faq: [
    { q: "How long does it take?", a: "3 to 6 weeks." },
    { q: "What does it cost?", a: "Fixed price after audit." },
    { q: "Which channels?", a: "Web, WhatsApp." },
  ],
  cta: { primary: "Book a call", secondary: "WhatsApp us" },
  meta: { title: "AI Chatbots", description: "Custom AI chatbots for support and sales." },
};

describe("orgGraph", () => {
  const graph = orgGraph();
  const org = nodeOfType(graph, "Organization");
  const website = nodeOfType(graph, "WebSite");

  it("has stable @id anchors", () => {
    expect(org["@id"]).toBe(`${site.url}/#org`);
    expect(website["@id"]).toBe(`${site.url}/#website`);
    expect(website.publisher).toEqual({ "@id": `${site.url}/#org` });
  });

  it("omits address and telephone (unconfirmed NAP data)", () => {
    expect(org).not.toHaveProperty("address");
    expect(org).not.toHaveProperty("telephone");
    // and nowhere in the serialized payload either
    const json = JSON.stringify(graph);
    expect(json).not.toContain('"address"');
    expect(json).not.toContain('"telephone"');
  });

  it("carries org identity from site config", () => {
    expect(org.name).toBe(site.name);
    expect(org.legalName).toBe(site.legalName);
    expect(org.logo).toBe(`${site.url}/opengraph-image`);
    expect(org.sameAs).toEqual(Object.values(site.social));
  });
});

describe("serviceGraph", () => {
  const graph = serviceGraph(fixture);

  it("FAQPage mainEntity count matches service.faq length", () => {
    const faqPage = nodeOfType(graph, "FAQPage");
    const mainEntity = faqPage.mainEntity as Node[];
    expect(mainEntity).toHaveLength(fixture.faq.length);
    expect(mainEntity[0]).toEqual({
      "@type": "Question",
      name: fixture.faq[0].q,
      acceptedAnswer: { "@type": "Answer", text: fixture.faq[0].a },
    });
  });

  it("Service references #org as provider and uses meta.description", () => {
    const service = nodeOfType(graph, "Service");
    expect(service.provider).toEqual({ "@id": `${site.url}/#org` });
    expect(service.description).toBe(fixture.meta.description);
    expect(service.url).toBe(`${site.url}/services/${fixture.slug}`);
  });

  it("breadcrumb is Home > Services > name, last item without `item`", () => {
    const crumbs = nodeOfType(graph, "BreadcrumbList")
      .itemListElement as Node[];
    expect(crumbs.map((c) => c.name)).toEqual(["Home", "Services", fixture.name]);
    expect(crumbs[0].item).toBe(site.url);
    expect(crumbs[2]).not.toHaveProperty("item");
  });
});

describe("blogPostingGraph", () => {
  it("builds BlogPosting + breadcrumb", () => {
    const graph = blogPostingGraph({
      slug: "first-post",
      title: "First Post",
      description: "A post.",
      date: "2026-08-06",
    });
    const post = nodeOfType(graph, "BlogPosting");
    expect(post.url).toBe(`${site.url}/blog/first-post`);
    expect(post.datePublished).toBe("2026-08-06");
    expect(nodeOfType(graph, "BreadcrumbList")).toBeDefined();
  });
});

describe("breadcrumbGraph", () => {
  it("numbers positions and omits `item` on the current page", () => {
    const graph = breadcrumbGraph([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]);
    const crumbs = nodeOfType(graph, "BreadcrumbList").itemListElement as Node[];
    expect(crumbs.map((c) => c.position)).toEqual([1, 2]);
    expect(crumbs[1]).not.toHaveProperty("item");
  });
});

describe("script serialization", () => {
  it("escapes < so payloads cannot break out of the script tag", () => {
    const html = serializeJsonLd({ a: "</script><script>alert(1)</script>" });
    expect(html).not.toContain("<");
    expect(html).toContain("\\u003c/script");
  });

  it("JsonLd component injects the escaped payload", () => {
    const el = JsonLd({ data: { a: "<b>" } });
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
