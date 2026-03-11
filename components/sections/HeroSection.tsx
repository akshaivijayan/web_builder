"use client";

import { motion } from "framer-motion";

import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";
import { picsumFallbackUrl, unsplashSourceUrl } from "@/lib/image-utils";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  cta: string;
  designSystem: DesignSystem;
}

export function HeroSection({ headline, subheadline, cta, designSystem }: HeroSectionProps) {
  const outlineButton = designSystem.buttonStyle.includes("outline");
  const imageQuery = [headline, subheadline, designSystem.themeName].filter(Boolean).join(", ");
  const heroImage = unsplashSourceUrl(imageQuery || "modern real estate landing", 1200, 900);
  const heroFallback = picsumFallbackUrl(imageQuery || "hero", 1200, 900);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className="relative overflow-hidden border p-8 md:p-12"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        background: `linear-gradient(145deg, ${withOpacity(designSystem.colors.primary, 0.14)}, ${designSystem.colors.surface})`,
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full blur-3xl"
        style={{ background: withOpacity(designSystem.colors.primary, 0.25) }}
      />
      <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.22em]" style={{ color: designSystem.colors.textSecondary }}>
            Signature Collection
          </p>
          <h2
            className="mt-3 text-3xl font-semibold leading-tight md:text-5xl"
            style={{
              color: designSystem.colors.textPrimary,
              fontFamily: designSystem.typography.headingFont
            }}
          >
            {headline}
          </h2>
          <p
            className="mt-4 max-w-xl text-base leading-relaxed md:text-lg"
            style={{
              color: designSystem.colors.textSecondary,
              fontFamily: designSystem.typography.bodyFont
            }}
          >
            {subheadline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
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
              {cta || "Get Started"}
            </button>
            <span className="text-sm" style={{ color: designSystem.colors.textSecondary }}>
              Trusted by international investors.
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {["Buy", "Rent", "Sell", "Invest"].map((pill) => (
              <span
                key={pill}
                className="inline-flex rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wide"
                style={{
                  borderColor: withOpacity(designSystem.colors.secondary, 0.7),
                  color: designSystem.colors.textSecondary,
                  backgroundColor: withOpacity(designSystem.colors.background, 0.65)
                }}
              >
                {pill}
              </span>
            ))}
          </div>
          <div
            className="mt-6 grid gap-3 rounded-2xl border p-3 md:grid-cols-[1.2fr_1fr_1fr_auto]"
            style={{
              borderColor: withOpacity(designSystem.colors.secondary, 0.65),
              backgroundColor: withOpacity(designSystem.colors.background, 0.72)
            }}
          >
            {[
              { label: "Location", value: "Dubai Marina" },
              { label: "Property Type", value: "Luxury Villa" },
              { label: "Budget", value: "AED 8M - AED 20M" }
            ].map((field) => (
              <div
                key={field.label}
                className="rounded-xl border px-3 py-2"
                style={{ borderColor: withOpacity(designSystem.colors.secondary, 0.45) }}
              >
                <p className="text-[11px] uppercase tracking-wide" style={{ color: designSystem.colors.textSecondary }}>
                  {field.label}
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: designSystem.colors.textPrimary }}>
                  {field.value}
                </p>
              </div>
            ))}
            <button
              type="button"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: designSystem.colors.primary,
                color: designSystem.colors.background
              }}
            >
              Search Properties
            </button>
          </div>
        </div>

        <motion.div
          className="grid gap-3"
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div
            className="relative overflow-hidden rounded-2xl border"
            style={{
              borderColor: withOpacity(designSystem.colors.secondary, 0.6),
              backgroundColor: withOpacity(designSystem.colors.background, 0.72)
            }}
          >
            <img
              src={heroImage}
              alt={headline || "Hero visual"}
              className="h-56 w-full object-cover"
              loading="lazy"
              onError={(event) => {
                const target = event.currentTarget;
                target.onerror = null;
                target.src = heroFallback;
              }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/65 via-slate-900/15 to-transparent p-4">
              <p className="text-sm font-medium text-white">Curated premium listings in Dubai</p>
            </div>
          </div>
          {["Prime districts", "Verified listings", "Expert advisors"].map((item) => (
            <div
              key={item}
              className="rounded-2xl border p-4 backdrop-blur"
              style={{
                borderColor: withOpacity(designSystem.colors.secondary, 0.6),
                backgroundColor: withOpacity(designSystem.colors.background, 0.6),
                color: designSystem.colors.textPrimary,
                fontFamily: designSystem.typography.bodyFont
              }}
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
