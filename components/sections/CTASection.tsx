import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";

interface CTASectionProps {
  headline?: string;
  cta?: string;
  designSystem: DesignSystem;
}

export function CTASection({ headline, cta, designSystem }: CTASectionProps) {
  const outlineButton = designSystem.buttonStyle.includes("outline");
  return (
    <section
      className="relative overflow-hidden border p-8 text-center md:p-12"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        background: `linear-gradient(145deg, ${withOpacity(designSystem.colors.primary, 0.2)}, ${designSystem.colors.surface})`,
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <div
        className="pointer-events-none absolute -bottom-16 -left-10 h-52 w-52 rounded-full blur-3xl"
        style={{ background: withOpacity(designSystem.colors.primary, 0.22) }}
      />
      <p className="relative text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        Call To Action
      </p>
      <p
        className="relative mt-3 text-2xl font-semibold md:text-4xl"
        style={{ color: designSystem.colors.textPrimary, fontFamily: designSystem.typography.headingFont }}
      >
        {headline || "Ready to launch your page?"}
      </p>
      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          style={{
            borderRadius: designSystem.radius,
            backgroundColor: outlineButton ? "transparent" : designSystem.colors.primary,
            color: outlineButton ? designSystem.colors.primary : designSystem.colors.background,
            border: `1px solid ${designSystem.colors.primary}`,
            fontFamily: designSystem.typography.bodyFont
          }}
        >
          {cta || "Start now"}
        </button>
        <button
          type="button"
          className="px-6 py-3 text-sm font-semibold"
          style={{
            borderRadius: designSystem.radius,
            border: `1px solid ${withOpacity(designSystem.colors.secondary, 0.8)}`,
            color: designSystem.colors.textPrimary,
            backgroundColor: withOpacity(designSystem.colors.background, 0.55),
            fontFamily: designSystem.typography.bodyFont
          }}
        >
          Book a Demo
        </button>
      </div>
    </section>
  );
}
