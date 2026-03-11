"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { type PageLayout, type Section } from "@/lib/layout";

interface AIEditPanelProps {
  selectedSection: Section | null;
  layout: PageLayout;
  onSectionUpdated: (section: Section) => void;
}

export function AIEditPanel({
  selectedSection,
  layout,
  onSectionUpdated
}: AIEditPanelProps) {
  const [instruction, setInstruction] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!selectedSection) {
    return null;
  }

  async function handleGenerateEdit() {
    const trimmed = instruction.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/edit-section", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          section: selectedSection,
          instruction: trimmed,
          fullLayout: layout
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to generate section edit.");
      }

      const data = (await response.json()) as { section?: Section };
      if (!data.section || typeof data.section !== "object") {
        throw new Error("Invalid edit response.");
      }

      onSectionUpdated({ ...selectedSection, ...data.section });
      setInstruction("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected edit error.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="rounded-2xl border-blue-200 bg-white/95">
      <CardHeader className="pb-4">
        <CardTitle>Edit Section with AI</CardTitle>
        <CardDescription>
          Describe how you want to modify this section
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          value={instruction}
          onChange={(event) => setInstruction(event.target.value)}
          placeholder="Describe how you want to modify this section"
          className="min-h-24"
        />
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
          <p>Examples:</p>
          <p>- Make this hero more premium</p>
          <p>- Target luxury real estate buyers</p>
          <p>- Add urgency to the CTA</p>
        </div>
        <Button
          onClick={handleGenerateEdit}
          disabled={!instruction.trim() || isLoading}
          className="w-full"
        >
          <Sparkles className="mr-1.5 h-4 w-4" />
          {isLoading ? "Generating..." : "Generate Edit"}
        </Button>
        {error ? <p className="text-xs text-red-600">{error}</p> : null}
      </CardContent>
    </Card>
  );
}
