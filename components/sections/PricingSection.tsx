import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";

interface PricingSectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function PricingSection({ items, designSystem }: PricingSectionProps) {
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
        Pricing
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item}
            className="relative overflow-hidden border p-5 text-sm transition-transform duration-200 hover:-translate-y-1"
            style={{
              borderRadius: designSystem.radius,
              borderColor:
                index === 1 ? withOpacity(designSystem.colors.primary, 0.8) : designSystem.colors.secondary,
              background:
                index === 1
                  ? `linear-gradient(150deg, ${withOpacity(designSystem.colors.primary, 0.12)}, ${designSystem.colors.background})`
                  : designSystem.colors.background,
              color: designSystem.colors.textPrimary,
              fontFamily: designSystem.typography.bodyFont
            }}
          >
            {index === 1 ? (
              <span
                className="mb-4 inline-flex rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wide"
                style={{
                  backgroundColor: withOpacity(designSystem.colors.primary, 0.14),
                  color: designSystem.colors.primary
                }}
              >
                Most Popular
              </span>
            ) : null}
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
