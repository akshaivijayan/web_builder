"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Plus, Sparkles } from "lucide-react";

import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AIEditPanel } from "@/components/editor/ai-edit-panel";
import { AIWebsiteAssistantPanel } from "@/components/editor/ai-website-assistant-panel";
import { GENERATED_LAYOUT_STORAGE_KEY, PREVIEW_LAYOUT_STORAGE_KEY } from "@/lib/editor-storage";
import {
  coerceDesignSystem,
  coerceWebsiteLayout,
  createSection,
  DEFAULT_LAYOUT,
  type Section
} from "@/lib/layout";
import { useEditorStore } from "@/lib/stores/editor-store";

const defaultPrompt =
  "Create a landing page for a real estate agency in Dubai selling luxury villas.";

const componentTypes = [
  "hero",
  "features",
  "pricing",
  "testimonials",
  "gallery",
  "faq",
  "stats",
  "cta",
  "footer"
] as const;

interface EditorClientProps {
  initialPrompt?: string;
}

type ExportFormat = "nextjs" | "html" | "react";

export function EditorClient({ initialPrompt }: EditorClientProps) {
  const layout = useEditorStore((state) => state.layout);
  const selectedSectionId = useEditorStore((state) => state.selectedSectionId);
  const designSystem = useEditorStore((state) => state.designSystem);
  const setLayout = useEditorStore((state) => state.setLayout);
  const setDesignSystem = useEditorStore((state) => state.setDesignSystem);
  const selectSection = useEditorStore((state) => state.selectSection);
  const updateSection = useEditorStore((state) => state.updateSection);

  const [prompt, setPrompt] = useState(initialPrompt || defaultPrompt);
  const [redesignPrompt, setRedesignPrompt] = useState("");
  const [designPrompt, setDesignPrompt] = useState("");
  const [showDesignPromptInput, setShowDesignPromptInput] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRedesigning, setIsRedesigning] = useState(false);
  const [isRegeneratingDesign, setIsRegeneratingDesign] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("nextjs");
  const [isExportingCode, setIsExportingCode] = useState(false);
  const [exportDownloadUrl, setExportDownloadUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rawJson, setRawJson] = useState<string>(JSON.stringify(DEFAULT_LAYOUT, null, 2));

  const activeLayout = layout ?? DEFAULT_LAYOUT;
  const activeDesignSystem = designSystem ?? activeLayout.designSystem;
  const designCssVars = useMemo(
    () =>
      ({
        "--color-primary": activeDesignSystem.colors.primary,
        "--color-secondary": activeDesignSystem.colors.secondary,
        "--color-background": activeDesignSystem.colors.background,
        "--color-surface": activeDesignSystem.colors.surface,
        "--color-text-primary": activeDesignSystem.colors.textPrimary,
        "--color-text-secondary": activeDesignSystem.colors.textSecondary,
        "--font-heading": activeDesignSystem.typography.headingFont,
        "--font-body": activeDesignSystem.typography.bodyFont,
        "--radius": activeDesignSystem.radius
      }) as CSSProperties,
    [activeDesignSystem]
  );
  const hasPrompt = prompt.trim().length > 0;
  const sectionCount = useMemo(() => activeLayout.sections.length, [activeLayout.sections.length]);
  const selectedSection =
    activeLayout.sections.find((section) => section.id === selectedSectionId) ?? null;

  useEffect(() => {
    const stored = sessionStorage.getItem(GENERATED_LAYOUT_STORAGE_KEY);
    if (!stored) {
      return;
    }

    const applyStoredLayout = async () => {
      try {
        const parsed = JSON.parse(stored) as {
          prompt?: unknown;
          layout?: unknown;
        };

        if (typeof parsed.prompt === "string" && parsed.prompt.trim()) {
          setPrompt(parsed.prompt);
        }

        const nextLayout = coerceWebsiteLayout(parsed.layout, {
          promptHint: typeof parsed.prompt === "string" ? parsed.prompt : undefined,
          fallbackDesignSystem: activeDesignSystem
        });
        setLayout(nextLayout);
        if (typeof parsed.prompt === "string" && parsed.prompt.trim()) {
          try {
            const dsResponse = await fetch("/api/generate-design-system", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ prompt: parsed.prompt })
            });
            const dsData = (await dsResponse.json().catch(() => null)) as {
              designSystem?: unknown;
            } | null;
            if (dsData?.designSystem) {
              setDesignSystem(coerceDesignSystem(dsData.designSystem, parsed.prompt));
            }
          } catch {
            // Keep current/fallback design system if generation fails.
          }
        }
        setRawJson(JSON.stringify(nextLayout, null, 2));
        setError(null);
      } catch {
        setError("Saved generated layout was invalid.");
      } finally {
        sessionStorage.removeItem(GENERATED_LAYOUT_STORAGE_KEY);
      }
    };

    void applyStoredLayout();
  }, [activeDesignSystem, setDesignSystem, setLayout]);

  useEffect(() => {
    setRawJson(JSON.stringify(activeLayout, null, 2));
  }, [activeLayout]);

  useEffect(() => {
    return () => {
      if (exportDownloadUrl) {
        URL.revokeObjectURL(exportDownloadUrl);
      }
    };
  }, [exportDownloadUrl]);

  function addSection(type: (typeof componentTypes)[number]) {
    const nextSection = createSection(type);
    const nextLayout = {
      ...activeLayout,
      sections: [...activeLayout.sections, nextSection]
    };
    setLayout(nextLayout);
    selectSection(nextSection.id);
  }

  function removeSelectedSection() {
    if (!selectedSection || activeLayout.sections.length <= 1) {
      return;
    }

    const nextSections = activeLayout.sections.filter(
      (section) => section.id !== selectedSection.id
    );
    const nextLayout = {
      ...activeLayout,
      sections: nextSections
    };
    setLayout(nextLayout);
    selectSection(nextSections[0]?.id ?? null);
  }

  function removeSectionById(sectionId: string) {
    if (activeLayout.sections.length <= 1) {
      return;
    }
    const nextSections = activeLayout.sections.filter((section) => section.id !== sectionId);
    if (nextSections.length === activeLayout.sections.length) {
      return;
    }
    setLayout({
      ...activeLayout,
      sections: nextSections
    });
    if (selectedSectionId === sectionId) {
      selectSection(nextSections[0]?.id ?? null);
    }
  }

  function updateSelectedSection(newSection: Partial<Section>) {
    if (!selectedSection) {
      return;
    }
    updateSection(selectedSection.id, { ...selectedSection, ...newSection });
  }

  async function handleGenerate() {
    if (!hasPrompt || isGenerating) {
      return;
    }

    setIsGenerating(true);
    setError(null);
    setRawJson("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          stream: true
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to generate website layout.");
      }

      if (!response.body) {
        throw new Error("No response body received from the generation API.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let combined = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }

        combined += decoder.decode(value, { stream: true });
        setRawJson(combined);
      }

      const parsed = JSON.parse(combined);
      const nextLayout = coerceWebsiteLayout(parsed, {
        promptHint: prompt.trim(),
        fallbackDesignSystem: activeDesignSystem
      });
      setLayout(nextLayout);
      try {
        const dsResponse = await fetch("/api/generate-design-system", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ prompt: prompt.trim() })
        });
        const dsData = (await dsResponse.json().catch(() => null)) as {
          designSystem?: unknown;
        } | null;
        if (dsData?.designSystem) {
          setDesignSystem(coerceDesignSystem(dsData.designSystem, prompt.trim()));
        }
      } catch {
        // Keep current/fallback design system if generation fails.
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected generation error.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleRegenerateSection(sectionId: string) {
    const targetSection = activeLayout.sections.find((section) => section.id === sectionId);
    if (!targetSection) {
      return;
    }

    setError(null);
    try {
      const response = await fetch("/api/regenerate-section", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sectionType: targetSection.type,
          pageContext: activeLayout
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to regenerate section.");
      }

      const data = (await response.json()) as { section?: Section };
      if (!data.section) {
        throw new Error("Invalid regenerated section payload.");
      }
      const regeneratedSection = data.section;

      const nextLayout = {
        ...activeLayout,
        sections: activeLayout.sections.map((section) =>
          section.id === sectionId ? regeneratedSection : section
        )
      };
      setLayout(nextLayout);
      selectSection(regeneratedSection.id);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected regenerate error.";
      setError(message);
    }
  }

  async function handleRegeneratePage() {
    const instruction = redesignPrompt.trim();
    if (!instruction || isRedesigning) {
      return;
    }

    setIsRedesigning(true);
    setError(null);
    try {
      const response = await fetch("/api/regenerate-page", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          layout: activeLayout,
          instruction
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to regenerate page.");
      }

      const data = (await response.json()) as { layout?: unknown };
      const nextLayout = coerceWebsiteLayout(data.layout, {
        promptHint: instruction,
        fallbackDesignSystem: activeDesignSystem
      });
      setLayout(nextLayout);
      setRedesignPrompt("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected page regenerate error.";
      setError(message);
    } finally {
      setIsRedesigning(false);
    }
  }

  async function handleRegenerateDesign() {
    const promptValue = designPrompt.trim() || prompt.trim() || activeLayout.title;
    if (!promptValue || isRegeneratingDesign) {
      return;
    }

    setIsRegeneratingDesign(true);
    setError(null);
    try {
      const response = await fetch("/api/generate-design-system", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: promptValue
        })
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to regenerate design system.");
      }
      const data = (await response.json()) as { designSystem?: unknown };
      const nextDesignSystem = coerceDesignSystem(data.designSystem, promptValue);
      setDesignSystem(nextDesignSystem);
      setShowDesignPromptInput(false);
      setDesignPrompt("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected design regenerate error.";
      setError(message);
    } finally {
      setIsRegeneratingDesign(false);
    }
  }

  async function handleGenerateCodeExport() {
    setIsExportingCode(true);
    setExportError(null);
    if (exportDownloadUrl) {
      URL.revokeObjectURL(exportDownloadUrl);
      setExportDownloadUrl(null);
    }

    try {
      const response = await fetch("/api/export-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          layout: activeLayout,
          designSystem: activeDesignSystem,
          format: exportFormat
        })
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Code export failed.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setExportDownloadUrl(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected export error.";
      setExportError(message);
    } finally {
      setIsExportingCode(false);
    }
  }

  function handleOpenPreview() {
    localStorage.setItem(
      PREVIEW_LAYOUT_STORAGE_KEY,
      JSON.stringify({
        layout: activeLayout
      })
    );
    window.open("/preview", "_blank");
  }

  return (
    <div className="app-shell min-h-screen">
      <header className="border-b border-slate-200/70 bg-white/65 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
            PromptSite
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowDesignPromptInput((prev) => !prev)}
            >
              Regenerate Design
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowExportModal(true)}>
              Export Code
            </Button>
            <Button variant="secondary" size="sm" onClick={handleOpenPreview}>
              <Eye className="mr-1.5 h-4 w-4" />
              Preview
            </Button>
            <Button size="sm">Publish</Button>
          </div>
        </div>
      </header>

      <main className="container py-6">
        {showDesignPromptInput ? (
          <Card className="mb-4 rounded-2xl border-slate-200/80 bg-white/90">
            <CardHeader className="pb-4">
              <CardTitle>Regenerate Design</CardTitle>
              <CardDescription>Generate a new visual style without changing structure.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                value={designPrompt}
                onChange={(event) => setDesignPrompt(event.target.value)}
                placeholder="Make the page feel luxurious"
                className="min-h-20"
              />
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                <p>Example prompts:</p>
                <p>&ldquo;Make the design more minimal&rdquo;</p>
                <p>&ldquo;Make the page feel luxurious&rdquo;</p>
                <p>&ldquo;Make the design suitable for a fintech startup&rdquo;</p>
              </div>
              <Button onClick={handleRegenerateDesign} disabled={isRegeneratingDesign}>
                {isRegeneratingDesign ? "Generating Design..." : "Regenerate Design"}
              </Button>
            </CardContent>
          </Card>
        ) : null}

        <Card className="mb-4 rounded-2xl border-slate-200/80 bg-white/90">
          <CardHeader className="pb-4">
            <CardTitle>Redesign Page</CardTitle>
            <CardDescription>Regenerate the full layout using a style prompt.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={redesignPrompt}
              onChange={(event) => setRedesignPrompt(event.target.value)}
              placeholder="Make this page more modern"
              className="min-h-20"
            />
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              <p>Example prompts:</p>
              <p>&ldquo;Make this page more modern&rdquo;</p>
              <p>&ldquo;Optimize for luxury real estate investors&rdquo;</p>
              <p>&ldquo;Make it feel like a premium startup&rdquo;</p>
            </div>
            <Button
              onClick={handleRegeneratePage}
              disabled={!redesignPrompt.trim() || isRedesigning}
            >
              {isRedesigning ? "Redesigning..." : "Redesign Page"}
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:grid-cols-[260px_minmax(0,1fr)_320px]">
          <aside className="space-y-4">
            <Card className="rounded-2xl border-slate-200/80 bg-white/90">
              <CardHeader className="pb-4">
                <CardTitle>Components</CardTitle>
                <CardDescription>Add blocks to your page</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {componentTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    onClick={() => addSection(type)}
                  >
                    <span className="capitalize">{type}</span>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200/80 bg-white/90">
              <CardHeader className="pb-4">
                <CardTitle>AI Generation</CardTitle>
                <CardDescription>Generate full page from prompt</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  className="min-h-28"
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                />
                <Button
                  onClick={handleGenerate}
                  disabled={!hasPrompt || isGenerating}
                  className="w-full"
                >
                  <Sparkles className="mr-1.5 h-4 w-4" />
                  {isGenerating ? "Generating..." : "Generate Layout"}
                </Button>
                {error ? <p className="text-xs text-red-600">{error}</p> : null}
              </CardContent>
            </Card>
          </aside>

          <section>
            <Card className="rounded-2xl border-slate-200/80 bg-white/90">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle>{activeLayout.title}</CardTitle>
                    <CardDescription>{sectionCount} sections on canvas</CardDescription>
                  </div>
                  <Badge>Live Preview Canvas</Badge>
                </div>
              </CardHeader>
              <CardContent style={designCssVars}>
                <SectionRenderer
                  sections={activeLayout.sections}
                  designSystem={activeDesignSystem}
                  selectedSectionId={selectedSectionId}
                  onSelectSection={selectSection}
                  onEditSection={selectSection}
                  onRegenerateSection={handleRegenerateSection}
                  onDeleteSection={removeSectionById}
                />
              </CardContent>
            </Card>
          </section>

          <aside className="space-y-4">
            <AIWebsiteAssistantPanel layout={activeLayout} onApplyLayout={setLayout} />

            {selectedSection ? (
              <>
                <Card className="rounded-2xl border-blue-200 bg-white/95 shadow-soft transition-all">
                  <CardHeader className="pb-4">
                    <CardTitle>Properties</CardTitle>
                    <CardDescription>Edit selected component</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                        Page Title
                      </p>
                      <Input
                        value={activeLayout.title}
                        onChange={(event) =>
                          setLayout({ ...activeLayout, title: event.target.value })
                        }
                      />
                    </div>

                    <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
                      <p className="text-xs uppercase tracking-wide text-blue-700">
                        Selected: {selectedSection.type}
                      </p>
                    </div>

                    {selectedSection.type === "hero" ? (
                      <>
                        <Input
                          value={selectedSection.headline ?? ""}
                          onChange={(event) =>
                            updateSelectedSection({ headline: event.target.value })
                          }
                          placeholder="Headline"
                        />
                        <Textarea
                          value={selectedSection.subheadline ?? ""}
                          onChange={(event) =>
                            updateSelectedSection({ subheadline: event.target.value })
                          }
                          placeholder="Subheadline"
                          className="min-h-24"
                        />
                        <Input
                          value={selectedSection.cta ?? ""}
                          onChange={(event) => updateSelectedSection({ cta: event.target.value })}
                          placeholder="CTA"
                        />
                      </>
                    ) : null}

                    {["features", "pricing", "gallery", "faq", "stats"].includes(selectedSection.type) ? (
                      <Textarea
                        value={Array.isArray(selectedSection.items) ? selectedSection.items.join("\n") : ""}
                        onChange={(event) =>
                          updateSelectedSection({
                            items: event.target.value
                              .split("\n")
                              .map((line) => line.trim())
                              .filter(Boolean)
                          })
                        }
                        placeholder="One item per line"
                        className="min-h-28"
                      />
                    ) : null}

                    {selectedSection.type === "testimonials" ? (
                      <Textarea
                        value={Array.isArray(selectedSection.items) ? selectedSection.items.join("\n") : ""}
                        onChange={(event) =>
                          updateSelectedSection({
                            items: event.target.value
                              .split("\n")
                              .map((line) => line.trim())
                              .filter(Boolean)
                          })
                        }
                        placeholder="One testimonial per line"
                        className="min-h-28"
                      />
                    ) : null}

                    {selectedSection.type === "cta" ? (
                      <>
                        <Input
                          value={selectedSection.headline ?? ""}
                          onChange={(event) =>
                            updateSelectedSection({ headline: event.target.value })
                          }
                          placeholder="CTA Headline"
                        />
                        <Input
                          value={selectedSection.cta ?? ""}
                          onChange={(event) => updateSelectedSection({ cta: event.target.value })}
                          placeholder="CTA Button Label"
                        />
                      </>
                    ) : null}

                    {selectedSection.type === "footer" ? (
                      <>
                        <Input
                          value={selectedSection.text ?? ""}
                          onChange={(event) => updateSelectedSection({ text: event.target.value })}
                          placeholder="Footer text"
                        />
                        <Textarea
                          value={Array.isArray(selectedSection.links) ? selectedSection.links.join("\n") : ""}
                          onChange={(event) =>
                            updateSelectedSection({
                              links: event.target.value
                                .split("\n")
                                .map((line) => line.trim())
                                .filter(Boolean)
                            })
                          }
                          placeholder="One link label per line"
                          className="min-h-24"
                        />
                      </>
                    ) : null}

                    <Button variant="secondary" onClick={removeSelectedSection} className="w-full">
                      Remove Selected Section
                    </Button>
                  </CardContent>
                </Card>

                <AIEditPanel
                  selectedSection={selectedSection}
                  layout={activeLayout}
                  onSectionUpdated={(section) => {
                    const nextLayout = {
                      ...activeLayout,
                      sections: activeLayout.sections.map((existingSection) =>
                        existingSection.id === section.id ? section : existingSection
                      )
                    };
                    setLayout(nextLayout);
                  }}
                />
              </>
            ) : (
              <Card className="rounded-2xl border-slate-200/80 bg-white/80">
                <CardHeader className="pb-4">
                  <CardTitle>Properties</CardTitle>
                  <CardDescription>
                    Click a section on the canvas to open the edit panel.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}

            <Card className="rounded-2xl border-slate-200/80 bg-white/90">
              <CardHeader className="pb-4">
                <CardTitle>Layout JSON</CardTitle>
                <CardDescription>Edit and apply JSON manually</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <textarea
                  className="h-48 w-full rounded-xl bg-slate-950 p-4 font-mono text-xs text-slate-100 outline-none"
                  value={rawJson}
                  onChange={(event) => setRawJson(event.target.value)}
                />
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setRawJson(JSON.stringify(activeLayout, null, 2))}
                  >
                    Sync From Store
                  </Button>
                  <Button
                    onClick={() => {
                      try {
                        const parsed = JSON.parse(rawJson);
                        const nextLayout = coerceWebsiteLayout(parsed, {
                          fallbackDesignSystem: activeDesignSystem
                        });
                        setLayout(nextLayout);
                        setError(null);
                      } catch {
                        setError("Invalid JSON. Fix JSON before applying.");
                      }
                    }}
                  >
                    Apply JSON
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      {showExportModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Export Code</h2>
              <button
                type="button"
                className="rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
                onClick={() => {
                  setShowExportModal(false);
                  setExportError(null);
                }}
              >
                Close
              </button>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="export-format"
                  checked={exportFormat === "nextjs"}
                  onChange={() => setExportFormat("nextjs")}
                />
                Next.js Project
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="export-format"
                  checked={exportFormat === "html"}
                  onChange={() => setExportFormat("html")}
                />
                HTML + Tailwind
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="export-format"
                  checked={exportFormat === "react"}
                  onChange={() => setExportFormat("react")}
                />
                React Components
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button onClick={handleGenerateCodeExport} disabled={isExportingCode}>
                {isExportingCode ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-slate-600" />
                    Generating Code...
                  </span>
                ) : (
                  "Generate Code"
                )}
              </Button>
              {exportDownloadUrl ? (
                <a
                  href={exportDownloadUrl}
                  download="generated-site.zip"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-slate-50"
                >
                  Download ZIP
                </a>
              ) : null}
            </div>

            {exportError ? <p className="mt-3 text-sm text-red-600">{exportError}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
