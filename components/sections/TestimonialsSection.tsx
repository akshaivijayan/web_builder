"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";

import { type DesignSystem } from "@/lib/layout";
import { withOpacity } from "@/components/sections/style-utils";
import { picsumFallbackUrl, unsplashSourceUrl } from "@/lib/image-utils";

interface TestimonialsSectionProps {
  items: string[];
  designSystem: DesignSystem;
}

export function TestimonialsSection({ items, designSystem }: TestimonialsSectionProps) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" });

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
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: designSystem.colors.textSecondary }}>
        Testimonials
      </p>
      <div className="mt-5 overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {items.map((item, index) => {
            const avatarQuery = `luxury buyer portrait ${designSystem.themeName} ${index}`;
            const avatar = unsplashSourceUrl(avatarQuery, 160, 160);
            const avatarFallback = picsumFallbackUrl(avatarQuery, 160, 160);

            return (
              <div key={item} className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_62%] lg:flex-[0_0_44%]">
                <article
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: withOpacity(designSystem.colors.secondary, 0.65),
                    backgroundColor: withOpacity(designSystem.colors.background, 0.75)
                  }}
                >
                  <Quote className="mb-3 h-5 w-5" style={{ color: withOpacity(designSystem.colors.primary, 0.7) }} />
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: designSystem.colors.textPrimary, fontFamily: designSystem.typography.bodyFont }}
                  >
                    {item}
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <img
                      src={avatar}
                      alt={`Client ${index + 1}`}
                      className="h-10 w-10 rounded-full object-cover"
                      loading="lazy"
                      onError={(event) => {
                        const target = event.currentTarget;
                        target.onerror = null;
                        target.src = avatarFallback;
                      }}
                    />
                    <div>
                      <p className="text-sm font-medium" style={{ color: designSystem.colors.textPrimary }}>
                        Verified Client
                      </p>
                      <p className="text-xs" style={{ color: designSystem.colors.textSecondary }}>
                        Dubai Property Investor
                      </p>
                    </div>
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
