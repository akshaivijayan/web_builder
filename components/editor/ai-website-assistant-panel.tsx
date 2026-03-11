"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { coerceWebsiteLayout, type PageLayout } from "@/lib/layout";

interface AIWebsiteAssistantPanelProps {
  layout: PageLayout;
  onApplyLayout: (layout: PageLayout) => void;
}

export function AIWebsiteAssistantPanel({
  layout,
  onApplyLayout
}: AIWebsiteAssistantPanelProps) {
  const [instruction, setInstruction] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleApplyAIChanges() {
    const trimmed = instruction.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/ai-layout-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          instruction: trimmed,
          layout
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Assistant failed to update layout.");
      }

      const data = (await response.json()) as { layout?: unknown };
      if (!data.layout || typeof data.layout !== "object") {
        throw new Error("AI returned an invalid layout payload.");
      }
      const nextLayout = coerceWebsiteLayout(data.layout, {
        promptHint: trimmed,
        fallbackDesignSystem: layout.designSystem
      });
      onApplyLayout(nextLayout);
      setSuccessMessage("Layout updated with AI changes.");
      setInstruction("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected assistant error.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="rounded-2xl border-blue-200 bg-white/95">
      <CardHeader className="pb-4">
        <CardTitle>AI Website Assistant</CardTitle>
        <CardDescription>Tell AI how to modify your website...</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          value={instruction}
          onChange={(event) => setInstruction(event.target.value)}
          placeholder="Tell AI how to modify your website..."
          className="min-h-24"
        />
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
          <p>Examples:</p>
          <p>- Make the hero more premium</p>
          <p>- Add a pricing section</p>
          <p>- Optimize the page for real estate investors</p>
          <p>- Rewrite the features section</p>
        </div>
        <Button
          onClick={handleApplyAIChanges}
          disabled={!instruction.trim() || isLoading}
          className="w-full"
        >
          <Sparkles className="mr-1.5 h-4 w-4" />
          {isLoading ? "Applying AI Changes..." : "Apply AI Changes"}
        </Button>
        {successMessage ? <p className="text-xs text-emerald-600">{successMessage}</p> : null}
        {error ? <p className="text-xs text-red-600">{error}</p> : null}
      </CardContent>
    </Card>
  );
}
