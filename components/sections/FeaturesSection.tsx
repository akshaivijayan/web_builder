"use client";

import { motion } from "framer-motion";

import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";
import { picsumFallbackUrl, unsplashSourceUrl } from "@/lib/image-utils";

interface FeaturesSectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function FeaturesSection({ items, designSystem }: FeaturesSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="border p-8"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        backgroundColor: withOpacity(designSystem.colors.surface, 0.92),
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        Key Features
      </p>
      <motion.div
        className="mt-5 grid gap-4 md:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } }
        }}
      >
        {items.map((item, index) => (
          <motion.article
            key={item}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0 }
            }}
            className="group rounded-2xl border p-5 transition-transform duration-200 hover:-translate-y-1"
            style={{
              borderColor: withOpacity(designSystem.colors.secondary, 0.7),
              backgroundColor: withOpacity(designSystem.colors.background, 0.76)
            }}
          >
            <div className="relative mb-4 overflow-hidden rounded-xl">
              <img
                src={unsplashSourceUrl(`${item}, ${designSystem.themeName}, luxury architecture`, 600, 380)}
                alt={item}
                className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                onError={(event) => {
                  const target = event.currentTarget;
                  target.onerror = null;
                  target.src = picsumFallbackUrl(`${item}-${index}`, 600, 380);
                }}
              />
            </div>
            <div
              className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold"
              style={{
                backgroundColor: withOpacity(designSystem.colors.primary, 0.16),
                color: designSystem.colors.primary
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: designSystem.colors.textPrimary, fontFamily: designSystem.typography.bodyFont }}
            >
              {item}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}
