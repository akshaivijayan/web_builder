import { NextResponse } from "next/server";

import { type PageLayout, type Section } from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You are PromptSite's section editor.
You receive:
1) a selected section JSON
2) a user instruction
3) the full page layout JSON

Return only valid JSON for the updated section object.
Rules:
- Keep the same "id" and "type".
- Make copy feel premium, contemporary, and conversion-focused.
- Preserve schema shape for section type:
  - hero: { id, type, headline, subheadline, cta }
  - features: { id, type, items: string[] }
  - pricing: { id, type, items: string[] }
  - testimonials: { id, type, items: string[] }
  - gallery: { id, type, items: string[] }
  - faq: { id, type, items: string[] }
  - stats: { id, type, items: string[] }
  - cta: { id, type, headline, cta }
  - footer: { id, type, text, links: string[] }
- If editing list items, make them specific and visually evocative (avoid generic placeholders).
- No markdown, no code fences, no explanations.`;

function normalizeSection(section: unknown, fallback: Section): Section {
  if (!section || typeof section !== "object") {
    return fallback;
  }

  const candidate = section as Record<string, unknown>;
  const normalized: Section = {
    ...fallback,
    ...candidate,
    id: fallback.id,
    type: fallback.type
  };

  if (
    fallback.type === "features" ||
    fallback.type === "pricing" ||
    fallback.type === "testimonials" ||
    fallback.type === "gallery" ||
    fallback.type === "faq" ||
    fallback.type === "stats"
  ) {
    normalized.items = Array.isArray(candidate.items)
      ? candidate.items.filter((item): item is string => typeof item === "string")
      : Array.isArray(fallback.items)
        ? fallback.items
        : [];
  }

  if (fallback.type === "footer") {
    normalized.links = Array.isArray(candidate.links)
      ? candidate.links.filter((item): item is string => typeof item === "string")
      : Array.isArray(fallback.links)
        ? fallback.links
        : [];
  }

  return normalized;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      section?: Section;
      instruction?: string;
      fullLayout?: PageLayout;
    };

    if (!body.section || typeof body.section !== "object") {
      return NextResponse.json({ error: "section is required." }, { status: 400 });
    }

    const instruction = body.instruction?.trim();
    if (!instruction) {
      return NextResponse.json({ error: "instruction is required." }, { status: 400 });
    }

    if (!body.fullLayout || typeof body.fullLayout !== "object") {
      return NextResponse.json({ error: "fullLayout is required." }, { status: 400 });
    }

    const content = await mistralChatJson({
      temperature: 0.5,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            section: body.section,
            instruction,
            fullLayout: body.fullLayout
          })
        }
      ]
    });

    const parsed = JSON.parse(content);
    const updatedSection = normalizeSection(parsed, body.section);

    return NextResponse.json({ section: updatedSection });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Section edit failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
