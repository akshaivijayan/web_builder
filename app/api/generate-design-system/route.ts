import { NextResponse } from "next/server";

import {
  coerceDesignSystem,
  getFallbackDesignSystem,
  inferThemeFromPrompt,
  type DesignSystem
} from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You are an expert UI/UX designer.

Your task is to generate a modern design system for a landing page.

Return a structured JSON design system.

Consider the business type, brand positioning, and target audience.

Rules:
- Return only JSON
- Use modern design standards
- Ensure color contrast and readability
- Prefer current landing page trends: bold type contrast, atmospheric backgrounds, premium spacing rhythm, and polished CTA button styles.
`;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { prompt?: string } | null;
  const prompt = body?.prompt?.trim();
  if (!prompt) {
    return NextResponse.json({ error: "prompt is required." }, { status: 400 });
  }

  const theme = inferThemeFromPrompt(prompt);
  const fallback = getFallbackDesignSystem(theme);

  try {
    const content = await mistralChatJson({
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            prompt,
            format: {
              themeName: "string",
              colors: {
                primary: "string",
                secondary: "string",
                background: "string",
                surface: "string",
                textPrimary: "string",
                textSecondary: "string"
              },
              typography: {
                headingFont: "string",
                bodyFont: "string"
              },
              radius: "string",
              spacing: "string",
              buttonStyle: "string"
            }
          })
        }
      ]
    });

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json({ designSystem: fallback, fallbackUsed: true });
    }

    const designSystem: DesignSystem = coerceDesignSystem(parsed, prompt);
    return NextResponse.json({ designSystem, fallbackUsed: false });
  } catch {
    return NextResponse.json({ designSystem: fallback, fallbackUsed: true });
  }
}
