"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";
import { picsumFallbackUrl, unsplashSourceUrl } from "@/lib/image-utils";

interface GallerySectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function GallerySection({ items, designSystem }: GallerySectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start"
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="border p-8"
      style={{
        borderRadius: designSystem.radius,
        borderColor: designSystem.colors.secondary,
        backgroundColor: designSystem.colors.surface,
        padding: `calc(${designSystem.spacing} * 1.25)`
      }}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
          Gallery
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-full border p-1.5"
            style={{
              borderColor: withOpacity(designSystem.colors.secondary, 0.7),
              color: designSystem.colors.textPrimary
            }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            className="rounded-full border p-1.5"
            style={{
              borderColor: withOpacity(designSystem.colors.secondary, 0.7),
              color: designSystem.colors.textPrimary
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {items.map((item, index) => {
            const query = `${item}, ${designSystem.themeName}, premium real estate`;
            const imageUrl = unsplashSourceUrl(query, 1400, 900);
            const fallbackUrl = picsumFallbackUrl(`${query}-${index}`, 1400, 900);
            return (
              <div key={item} className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_58%] lg:flex-[0_0_44%]">
                <article
                  className="group relative overflow-hidden border p-4 text-sm"
                  style={{
                    borderRadius: designSystem.radius,
                    borderColor: withOpacity(designSystem.colors.secondary, 0.7),
                    backgroundColor: designSystem.colors.background,
                    color: designSystem.colors.background,
                    fontFamily: designSystem.typography.bodyFont
                  }}
                >
                  <img
                    src={imageUrl}
                    alt={item}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={(event) => {
                      const target = event.currentTarget;
                      target.onerror = null;
                      target.src = fallbackUrl;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/12 to-transparent" />
                  <div className="relative aspect-[16/10]">
                    <p className="absolute bottom-3 left-3 right-3 text-base font-medium">{item}</p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
