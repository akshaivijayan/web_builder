"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { coerceDesignSystem, coerceWebsiteLayout } from "@/lib/layout";
import { GENERATED_LAYOUT_STORAGE_KEY } from "@/lib/editor-storage";

export function LandingGenerateForm() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || isGenerating) {
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: trimmedPrompt,
          stream: false
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to generate website.");
      }

      const data = (await response.json()) as unknown;
      const layout = coerceWebsiteLayout(data, { promptHint: trimmedPrompt });

      let dsData: { designSystem?: unknown } | null = null;
      try {
        const dsResponse = await fetch("/api/generate-design-system", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            prompt: trimmedPrompt
          })
        });
        dsData = (await dsResponse.json().catch(() => null)) as { designSystem?: unknown } | null;
      } catch {
        dsData = null;
      }
      const nextLayout = {
        ...layout,
        designSystem: coerceDesignSystem(dsData?.designSystem, trimmedPrompt)
      };

      sessionStorage.setItem(
        GENERATED_LAYOUT_STORAGE_KEY,
        JSON.stringify({
          prompt: trimmedPrompt,
          layout: nextLayout
        })
      );

      router.push(`/editor?prompt=${encodeURIComponent(trimmedPrompt)}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected generation error.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        name="prompt"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Describe your website idea... e.g. A clean fintech landing page for a startup targeting freelancers."
        className="min-h-32 rounded-2xl border-slate-200 bg-slate-50/60"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Powered by AI layouts, style tokens, and conversion-focused copy.
        </p>
        <Button type="submit" className="rounded-xl" disabled={!prompt.trim() || isGenerating}>
          {isGenerating ? "Generating..." : "Generate Website"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}
