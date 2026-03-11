import { NextResponse } from "next/server";

import { createSection, type PageLayout, type Section } from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You regenerate a single PromptSite section.
Input:
- sectionType: one of "hero", "features", "pricing", "testimonials", "gallery", "faq", "stats", "cta", "footer"
- pageContext: full page layout context object

Return only JSON for one brand new section.
Rules:
- Must include a NEW id string.
- type must match sectionType.
- The content should feel premium and contemporary, not generic template text.
- Keep schema by type:
  - hero: { id, type, headline, subheadline, cta }
  - features: { id, type, items: string[] }
  - pricing: { id, type, items: string[] }
  - testimonials: { id, type, items: string[] }
  - gallery: { id, type, items: string[] }
  - faq: { id, type, items: string[] }
  - stats: { id, type, items: string[] }
  - cta: { id, type, headline, cta }
- footer: { id, type, text, links: string[] }
- For items arrays, use vivid, specific phrases suitable for modern visual layouts.
- No markdown, no prose, no code fences.`;

function newId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sec_${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeRegeneratedSection(input: unknown, sectionType: string): Section {
  const fallback = createSection(sectionType);

  if (!input || typeof input !== "object") {
    return {
      ...fallback,
      id: newId(),
      type: sectionType
    };
  }

  const raw = input as Record<string, unknown>;
  const next: Section = {
    ...fallback,
    ...raw,
    id: typeof raw.id === "string" && raw.id.trim() ? raw.id : newId(),
    type: sectionType
  };

  if (
    sectionType === "features" ||
    sectionType === "pricing" ||
    sectionType === "testimonials" ||
    sectionType === "gallery" ||
    sectionType === "faq" ||
    sectionType === "stats"
  ) {
    next.items = Array.isArray(raw.items)
      ? raw.items.filter((item): item is string => typeof item === "string")
      : Array.isArray(fallback.items)
        ? fallback.items
        : [];
  }

  if (sectionType === "footer") {
    next.links = Array.isArray(raw.links)
      ? raw.links.filter((item): item is string => typeof item === "string")
      : Array.isArray(fallback.links)
        ? fallback.links
        : [];
  }

  return next;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      sectionType?: string;
      pageContext?: PageLayout;
    };

    const sectionType = body.sectionType?.trim();
    if (!sectionType) {
      return NextResponse.json({ error: "sectionType is required." }, { status: 400 });
    }

    const allowedTypes = [
      "hero",
      "features",
      "pricing",
      "testimonials",
      "gallery",
      "faq",
      "stats",
      "cta",
      "footer"
    ];
    if (!allowedTypes.includes(sectionType)) {
      return NextResponse.json({ error: "Unsupported sectionType." }, { status: 400 });
    }

    if (!body.pageContext || typeof body.pageContext !== "object") {
      return NextResponse.json({ error: "pageContext is required." }, { status: 400 });
    }

    const content = await mistralChatJson({
      temperature: 0.8,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            sectionType,
            pageContext: body.pageContext
          })
        }
      ]
    });

    const parsed = JSON.parse(content);
    const section = normalizeRegeneratedSection(parsed, sectionType);
    if (!section.id || typeof section.id !== "string") {
      section.id = newId();
    }

    return NextResponse.json({ section });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Section regenerate failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
