import { type DesignSystem, type Section } from "@/lib/layout";

import { CTASection } from "@/components/sections/CTASection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

interface SectionRendererProps {
  sections: Section[];
  designSystem: DesignSystem;
  interactive?: boolean;
  selectedSectionId?: string | null;
  onSelectSection?: (sectionId: string) => void;
  onEditSection?: (sectionId: string) => void;
  onRegenerateSection?: (sectionId: string) => void;
  onDeleteSection?: (sectionId: string) => void;
}

export function SectionRenderer({
  sections,
  designSystem,
  interactive = true,
  selectedSectionId,
  onSelectSection,
  onEditSection,
  onRegenerateSection,
  onDeleteSection
}: SectionRendererProps) {
  return (
    <div
      className={interactive ? "space-y-6 rounded-3xl border p-5 md:p-8" : "space-y-8"}
      style={{
        borderColor: interactive ? designSystem.colors.secondary : "transparent",
        background: interactive
          ? `linear-gradient(180deg, ${designSystem.colors.background}, ${designSystem.colors.surface})`
          : "transparent"
      }}
    >
      {sections.map((section) => {
        const key = section.id;
        const isSelected = section.id === selectedSectionId;

        let content: JSX.Element | null = null;

        switch (section.type) {
          case "hero":
            content = (
              <HeroSection
                headline={section.headline}
                subheadline={section.subheadline}
                cta={section.cta}
                designSystem={designSystem}
              />
            );
            break;
          case "features":
            content = <FeaturesSection items={section.items} designSystem={designSystem} />;
            break;
          case "pricing":
            content = <PricingSection items={section.items} designSystem={designSystem} />;
            break;
          case "testimonials":
            content = <TestimonialsSection items={section.items} designSystem={designSystem} />;
            break;
          case "gallery":
            content = <GallerySection items={section.items} designSystem={designSystem} />;
            break;
          case "faq":
            content = <FAQSection items={section.items} designSystem={designSystem} />;
            break;
          case "stats":
            content = <StatsSection items={section.items} designSystem={designSystem} />;
            break;
          case "cta":
            content = <CTASection headline={section.headline} cta={section.cta} designSystem={designSystem} />;
            break;
          case "footer":
            content = <FooterSection text={section.text} links={section.links} designSystem={designSystem} />;
            break;
          default:
            content = null;
        }

        if (!content) {
          return null;
        }

        if (!interactive) {
          return <div key={key}>{content}</div>;
        }

        return (
          <div
            key={key}
            role="button"
            tabIndex={0}
            onClick={() => onSelectSection?.(section.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelectSection?.(section.id);
              }
            }}
            className={`group relative block w-full rounded-2xl text-left transition focus-visible:outline-none ${
              isSelected
                ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-50"
                : "hover:ring-2 hover:ring-blue-300 hover:ring-offset-2 hover:ring-offset-slate-50"
            }`}
          >
            <div className="pointer-events-none absolute right-3 top-3 z-20 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
              <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md shadow-sm">
                <button
                  type="button"
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEditSection?.(section.id);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    onRegenerateSection?.(section.id);
                  }}
                >
                  Regenerate
                </button>
                <button
                  type="button"
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDeleteSection?.(section.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
            {content}
          </div>
        );
      })}
    </div>
  );
}
