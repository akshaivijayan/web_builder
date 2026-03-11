import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";

interface StatsSectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function StatsSection({ items, designSystem }: StatsSectionProps) {
  return (
    <section
      className="border p-8"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        background: `linear-gradient(160deg, ${withOpacity(designSystem.colors.primary, 0.12)}, ${designSystem.colors.surface})`,
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        Impact
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item}
            className="border p-5"
            style={{
              borderRadius: designSystem.radius,
              borderColor: withOpacity(designSystem.colors.secondary, 0.7),
              backgroundColor: withOpacity(designSystem.colors.background, 0.7)
            }}
          >
            <p
              className="text-3xl font-semibold"
              style={{ color: designSystem.colors.textPrimary, fontFamily: designSystem.typography.headingFont }}
            >
              {item.split(" ").slice(0, 2).join(" ")}
            </p>
            <p
              className="mt-2 text-sm"
              style={{ color: designSystem.colors.textSecondary, fontFamily: designSystem.typography.bodyFont }}
            >
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
