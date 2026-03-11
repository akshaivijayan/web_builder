import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";

interface FooterSectionProps {
  text?: string;
  links?: string[];
  designSystem: DesignSystem;
}

export function FooterSection({ text, links = [], designSystem }: FooterSectionProps) {
  return (
    <footer
      className="border p-7"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        backgroundColor: withOpacity(designSystem.colors.surface, 0.95),
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        Footer
      </p>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p
          className="text-sm"
          style={{ color: designSystem.colors.textSecondary, fontFamily: designSystem.typography.bodyFont }}
        >
          {text || "(c) PromptSite. All rights reserved."}
        </p>
        {links.length > 0 ? (
          <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: designSystem.colors.textSecondary }}>
            {links.map((link) => (
              <span
                key={link}
                className="rounded-full border px-2.5 py-1"
                style={{
                  borderColor: withOpacity(designSystem.colors.secondary, 0.7),
                  backgroundColor: withOpacity(designSystem.colors.background, 0.6)
                }}
              >
                {link}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
