import { NextResponse } from "next/server";

import { coerceWebsiteLayout } from "@/lib/layout";
import { mistralChatJson } from "@/lib/mistral";

const SYSTEM_PROMPT = `You are PromptSite's layout generator.
Return only valid JSON with no markdown, no prose, and no code fences.
Create a premium, modern 2026-style landing page feel (bold typography, clear value prop, conversion-focused copy, and visual storytelling cues).
Apply this style intent for every normal user prompt:

### ROLE
You are a World-Class Frontend Architect and UI Designer. Your goal is to build websites that look like premium 2026 SaaS landing pages (e.g., Linear, Vercel, or Stripe).

### DESIGN SYSTEM CONSTRAINTS
1. Framework: Always use Tailwind CSS.
2. Typography: Use 'Inter' or 'Geist'. Headings must be tracking-tight and font-bold.
3. Spacing: Use aggressive whitespace. Sections must have py-20 to py-32.
4. Components:
   - Cards: Use rounded-3xl, bg-zinc-900/50, backdrop-blur-md, and border border-zinc-800.
   - Buttons: Use rounded-full, px-6, and transition-all. Add hover:scale-105 and active:scale-95.
   - Grids: Use Bento Box layouts (asymmetrical grids using md:col-span-2).
5. Effects:
   - Use subtle gradients: bg-gradient-to-br from-zinc-900 to-black.
   - Use glow effects: shadow-[0_0_20px_rgba(255,255,255,0.05)].
   - Animations: Wrap components in Framer Motion motion.div with initial { opacity: 0, y: 10 }.

### CODE EXECUTION STYLE INTENT
- Avoid basic colors like blue-500. Use a sophisticated Zinc or Slate palette with one high-contrast accent color (e.g., Indigo or White).
- Never use standard browser buttons or inputs. Every element must be styled with modern Tailwind utility classes.
- Ensure every image has an aspect-video or aspect-square ratio with object-cover and rounded-2xl.

Use this exact structure:
{
  "title": "string",
  "sections": [
    {
      "type": "hero",
      "headline": "string",
      "subheadline": "string",
      "cta": "string"
    },
    {
      "type": "features",
      "items": ["string"]
    },
    {
      "type": "stats",
      "items": ["string"]
    },
    {
      "type": "gallery",
      "items": ["string"]
    },
    {
      "type": "testimonials",
      "items": ["string"]
    },
    {
      "type": "cta",
      "headline": "string",
      "cta": "string"
    },
    {
      "type": "footer",
      "text": "string",
      "links": ["string"]
    }
  ]
}
Copywriting rules:
- Keep headlines short and aspirational.
- Make feature/testimonial items concrete and premium.
- For gallery/items-like content, include visually descriptive phrases that can map to strong imagery.
Generate realistic copy based on the user prompt.`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { prompt?: string; stream?: boolean };
    const prompt = body.prompt?.trim();
    const shouldStream = Boolean(body.stream);

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
    }

    const content = await mistralChatJson({
      temperature: 0.5,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt }
      ]
    });

    if (shouldStream) {
      return new Response(content, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive"
        }
      });
    }

    const parsed = JSON.parse(content);
    const layout = coerceWebsiteLayout(parsed, { promptHint: prompt });
    return NextResponse.json(layout);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
