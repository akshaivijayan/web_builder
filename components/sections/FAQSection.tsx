import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";

interface FAQSectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function FAQSection({ items, designSystem }: FAQSectionProps) {
  return (
    <section
      className="border p-8"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        backgroundColor: designSystem.colors.surface,
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        FAQ
      </p>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start justify-between gap-4 border px-4 py-3 text-sm"
            style={{
              borderRadius: designSystem.radius,
              borderColor: withOpacity(designSystem.colors.secondary, 0.7),
              backgroundColor: withOpacity(designSystem.colors.background, 0.72),
              color: designSystem.colors.textPrimary,
              fontFamily: designSystem.typography.bodyFont
            }}
          >
            <span>{item}</span>
            <span
              className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-semibold"
              style={{
                backgroundColor: withOpacity(designSystem.colors.primary, 0.14),
                color: designSystem.colors.primary
              }}
            >
              +
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
