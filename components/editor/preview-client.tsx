"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { PREVIEW_LAYOUT_STORAGE_KEY } from "@/lib/editor-storage";
import { coerceWebsiteLayout, DEFAULT_LAYOUT, type PageLayout } from "@/lib/layout";

export function PreviewClient() {
  const [layout, setLayout] = useState<PageLayout>(DEFAULT_LAYOUT);

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem(PREVIEW_LAYOUT_STORAGE_KEY) ||
        sessionStorage.getItem(PREVIEW_LAYOUT_STORAGE_KEY);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw) as { layout?: unknown };
      const nextLayout = coerceWebsiteLayout(parsed.layout);
      setLayout(nextLayout);
    } catch {
      setLayout(DEFAULT_LAYOUT);
    }
  }, []);

  const vars = useMemo(
    () =>
      ({
        "--color-primary": layout.designSystem.colors.primary,
        "--color-secondary": layout.designSystem.colors.secondary,
        "--color-background": layout.designSystem.colors.background,
        "--color-surface": layout.designSystem.colors.surface,
        "--color-text-primary": layout.designSystem.colors.textPrimary,
        "--color-text-secondary": layout.designSystem.colors.textSecondary,
        "--font-heading": layout.designSystem.typography.headingFont,
        "--font-body": layout.designSystem.typography.bodyFont,
        "--radius": layout.designSystem.radius
      }) as CSSProperties,
    [layout]
  );

  return (
    <div className="app-shell min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight text-white">{layout.title}</h1>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#buy" className="hover:text-white">
              Buy
            </a>
            <a href="#rent" className="hover:text-white">
              Rent
            </a>
            <a href="#sell" className="hover:text-white">
              Sell
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-900">
              Book Consultation
            </button>
            <Link href="/editor" className="text-sm font-medium text-slate-200 hover:text-white">
              Back to Editor
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-8 md:py-12" style={vars}>
        <SectionRenderer sections={layout.sections} designSystem={layout.designSystem} interactive={false} />
      </main>
    </div>
  );
}
