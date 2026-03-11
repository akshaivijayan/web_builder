import { NextResponse } from "next/server";

import { coerceWebsiteLayout, type PageLayout } from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You redesign a full PromptSite page layout.
Input:
- layout: current full page layout JSON
- instruction: user redesign goal

Return only valid JSON for the full updated layout:
{
  "title": "string",
  "sections": [
    {
      "id": "string",
      "type": "hero|features|pricing|testimonials|gallery|faq|stats|cta|footer",
      "...": "section fields"
    }
  ]
}

Rules:
- Keep section schemas valid by type.
- Keep section order logical.
- You may rewrite copy, tone, positioning, and messaging based on instruction.
- Push toward modern premium landing page patterns (editorial hero copy, social proof clarity, visual-first section language).
- Ensure gallery/features/testimonials items are specific and visually rich.
- Output JSON only (no markdown, no prose).`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      layout?: PageLayout;
      instruction?: string;
    };

    if (!body.layout || typeof body.layout !== "object") {
      return NextResponse.json({ error: "layout is required." }, { status: 400 });
    }

    const instruction = body.instruction?.trim();
    if (!instruction) {
      return NextResponse.json({ error: "instruction is required." }, { status: 400 });
    }

    const content = await mistralChatJson({
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            layout: body.layout,
            instruction
          })
        }
      ]
    });

    const parsed = JSON.parse(content);
    const layout = coerceWebsiteLayout(parsed, {
      promptHint: instruction,
      fallbackDesignSystem: body.layout.designSystem
    });

    return NextResponse.json({ layout });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Page regenerate failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
