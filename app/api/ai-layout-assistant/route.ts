import { NextResponse } from "next/server";

import { coerceWebsiteLayout, SUPPORTED_SECTION_TYPES, type PageLayout } from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You are an AI website layout editor.

Your task is to modify a landing page JSON layout based on a user instruction.

You must return an updated layout JSON.

Rules:

- Do not break the JSON structure.
- Maintain section ids when editing existing sections.
- Only add supported section types.

Supported sections:
hero
features
pricing
testimonials
gallery
faq
stats
cta
footer

You may perform these actions:

- edit section content
- add new sections
- remove sections
- reorder sections

Design for extensibility:
- Handle broader instruction intents gracefully (theme, conversion, translation, imagery, copywriting) while still returning valid layout JSON.
- Default to high-end modern landing page quality with confident positioning and visual-first section language.
- Prefer concrete, premium item phrasing for gallery/features/testimonials arrays.

Return ONLY JSON.

Do not include explanations.`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      instruction?: string;
      layout?: PageLayout;
    };

    const instruction = body.instruction?.trim();
    if (!instruction) {
      return NextResponse.json({ error: "instruction is required." }, { status: 400 });
    }
    if (!body.layout || typeof body.layout !== "object") {
      return NextResponse.json({ error: "layout is required." }, { status: 400 });
    }

    const content = await mistralChatJson({
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            instruction,
            layout: body.layout,
            supportedSectionTypes: SUPPORTED_SECTION_TYPES
          })
        }
      ]
    });

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json({ error: "AI returned invalid JSON." }, { status: 502 });
    }

    const layout = coerceWebsiteLayout(parsed, {
      promptHint: instruction,
      fallbackDesignSystem: body.layout.designSystem
    });
    return NextResponse.json({ layout });
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI layout assistant failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
