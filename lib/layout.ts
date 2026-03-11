export type Section = {
  id: string;
  type: string;
  // Dynamic payload per section type (hero/features/etc.)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export type DesignSystem = {
  themeName: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  radius: string;
  spacing: string;
  buttonStyle: string;
};

export type PageLayout = {
  title: string;
  designSystem: DesignSystem;
  sections: Section[];
};

export const SUPPORTED_SECTION_TYPES = [
  "hero",
  "features",
  "pricing",
  "testimonials",
  "gallery",
  "faq",
  "stats",
  "cta",
  "footer"
] as const;

type ThemeKey = "startup" | "real_estate" | "agency" | "portfolio" | "saas";

const FALLBACK_THEMES: Record<ThemeKey, DesignSystem> = {
  startup: {
    themeName: "Startup",
    colors: {
      primary: "#0F172A",
      secondary: "#E2E8F0",
      background: "#F8FAFC",
      surface: "#FFFFFF",
      textPrimary: "#0F172A",
      textSecondary: "#475569"
    },
    typography: {
      headingFont: "'Plus Jakarta Sans', sans-serif",
      bodyFont: "'Plus Jakarta Sans', sans-serif"
    },
    radius: "16px",
    spacing: "1rem",
    buttonStyle: "rounded-bold"
  },
  real_estate: {
    themeName: "Luxury Real Estate",
    colors: {
      primary: "#A98A4A",
      secondary: "#1E293B",
      background: "#0B1220",
      surface: "#111827",
      textPrimary: "#F8FAFC",
      textSecondary: "#CBD5E1"
    },
    typography: {
      headingFont: "'Playfair Display', serif",
      bodyFont: "'Inter', sans-serif"
    },
    radius: "18px",
    spacing: "1.25rem",
    buttonStyle: "pill-gold"
  },
  agency: {
    themeName: "Creative Agency",
    colors: {
      primary: "#2563EB",
      secondary: "#7C3AED",
      background: "#F5F7FF",
      surface: "#FFFFFF",
      textPrimary: "#0F172A",
      textSecondary: "#475569"
    },
    typography: {
      headingFont: "'Syne', sans-serif",
      bodyFont: "'Inter', sans-serif"
    },
    radius: "14px",
    spacing: "1rem",
    buttonStyle: "soft-gradient"
  },
  portfolio: {
    themeName: "Portfolio",
    colors: {
      primary: "#111827",
      secondary: "#9CA3AF",
      background: "#FAFAFA",
      surface: "#FFFFFF",
      textPrimary: "#111827",
      textSecondary: "#6B7280"
    },
    typography: {
      headingFont: "'Space Grotesk', sans-serif",
      bodyFont: "'IBM Plex Sans', sans-serif"
    },
    radius: "12px",
    spacing: "1rem",
    buttonStyle: "minimal-outline"
  },
  saas: {
    themeName: "SaaS",
    colors: {
      primary: "#2563EB",
      secondary: "#DBEAFE",
      background: "#F8FAFC",
      surface: "#FFFFFF",
      textPrimary: "#0F172A",
      textSecondary: "#64748B"
    },
    typography: {
      headingFont: "'Inter', sans-serif",
      bodyFont: "'Inter', sans-serif"
    },
    radius: "14px",
    spacing: "1rem",
    buttonStyle: "rounded-modern"
  }
};

export function inferThemeFromPrompt(prompt: string): ThemeKey {
  const value = prompt.toLowerCase();
  if (
    value.includes("real estate") ||
    value.includes("villa") ||
    value.includes("luxury") ||
    value.includes("property")
  ) {
    return "real_estate";
  }
  if (value.includes("agency") || value.includes("marketing") || value.includes("studio")) {
    return "agency";
  }
  if (value.includes("portfolio") || value.includes("personal brand")) {
    return "portfolio";
  }
  if (value.includes("saas") || value.includes("startup") || value.includes("b2b")) {
    return "saas";
  }
  return "startup";
}

export function getFallbackDesignSystem(theme: ThemeKey = "startup"): DesignSystem {
  return FALLBACK_THEMES[theme];
}

export function coerceDesignSystem(input: unknown, promptHint?: string): DesignSystem {
  const fallback = getFallbackDesignSystem(promptHint ? inferThemeFromPrompt(promptHint) : "startup");
  if (!input || typeof input !== "object") {
    return fallback;
  }

  const raw = input as Record<string, unknown>;
  const rawColors =
    raw.colors && typeof raw.colors === "object" ? (raw.colors as Record<string, unknown>) : {};
  const rawTypography =
    raw.typography && typeof raw.typography === "object"
      ? (raw.typography as Record<string, unknown>)
      : {};

  return {
    themeName: typeof raw.themeName === "string" ? raw.themeName : fallback.themeName,
    colors: {
      primary: typeof rawColors.primary === "string" ? rawColors.primary : fallback.colors.primary,
      secondary:
        typeof rawColors.secondary === "string" ? rawColors.secondary : fallback.colors.secondary,
      background:
        typeof rawColors.background === "string" ? rawColors.background : fallback.colors.background,
      surface: typeof rawColors.surface === "string" ? rawColors.surface : fallback.colors.surface,
      textPrimary:
        typeof rawColors.textPrimary === "string"
          ? rawColors.textPrimary
          : fallback.colors.textPrimary,
      textSecondary:
        typeof rawColors.textSecondary === "string"
          ? rawColors.textSecondary
          : fallback.colors.textSecondary
    },
    typography: {
      headingFont:
        typeof rawTypography.headingFont === "string"
          ? rawTypography.headingFont
          : fallback.typography.headingFont,
      bodyFont:
        typeof rawTypography.bodyFont === "string"
          ? rawTypography.bodyFont
          : fallback.typography.bodyFont
    },
    radius: typeof raw.radius === "string" ? raw.radius : fallback.radius,
    spacing: typeof raw.spacing === "string" ? raw.spacing : fallback.spacing,
    buttonStyle: typeof raw.buttonStyle === "string" ? raw.buttonStyle : fallback.buttonStyle
  };
}

export function newSectionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sec_${Math.random().toString(36).slice(2, 10)}`;
}

export function createSection(type: string): Section {
  if (type === "hero") {
    return {
      id: newSectionId(),
      type: "hero",
      headline: "New Hero Headline",
      subheadline: "Describe your offer clearly.",
      cta: "Get Started"
    };
  }
  if (type === "features") {
    return {
      id: newSectionId(),
      type: "features",
      items: ["Feature one", "Feature two", "Feature three"]
    };
  }
  if (type === "pricing") {
    return {
      id: newSectionId(),
      type: "pricing",
      items: ["Starter - $29/mo", "Growth - $79/mo", "Scale - $199/mo"]
    };
  }
  if (type === "testimonials") {
    return {
      id: newSectionId(),
      type: "testimonials",
      items: ["This company is amazing."]
    };
  }
  if (type === "gallery") {
    return {
      id: newSectionId(),
      type: "gallery",
      items: ["Waterfront Villa Exterior", "Penthouse Living Room", "Private Pool View"]
    };
  }
  if (type === "faq") {
    return {
      id: newSectionId(),
      type: "faq",
      items: [
        "What is included in the service?",
        "Can I cancel anytime?",
        "Do you support international customers?"
      ]
    };
  }
  if (type === "stats") {
    return {
      id: newSectionId(),
      type: "stats",
      items: ["98% client satisfaction", "120+ projects delivered", "$45M closed deals"]
    };
  }
  if (type === "cta") {
    return {
      id: newSectionId(),
      type: "cta",
      headline: "Ready to get started?",
      cta: "Book a demo"
    };
  }
  return {
    id: newSectionId(),
    type: "footer",
    text: "(c) 2026 PromptSite. All rights reserved.",
    links: ["Terms", "Privacy", "Contact"]
  };
}

export const DEFAULT_LAYOUT: PageLayout = {
  title: "Generated Landing Page",
  designSystem: getFallbackDesignSystem("startup"),
  sections: [
    createSection("hero"),
    createSection("features"),
    createSection("pricing"),
    createSection("testimonials"),
    createSection("cta"),
    createSection("footer")
  ]
};

function toStringList(input: unknown): string[] {
  if (!Array.isArray(input)) {
    return [];
  }
  return input.filter((value): value is string => typeof value === "string");
}

export function coerceWebsiteLayout(
  input: unknown,
  options?: { promptHint?: string; fallbackDesignSystem?: DesignSystem }
): PageLayout {
  const defaultDesign = options?.fallbackDesignSystem || coerceDesignSystem(undefined, options?.promptHint);
  if (!input || typeof input !== "object") {
    return {
      ...DEFAULT_LAYOUT,
      designSystem: defaultDesign
    };
  }

  const raw = input as {
    title?: unknown;
    pageTitle?: unknown;
    designSystem?: unknown;
    sections?: unknown[];
  };
  const sectionsInput = Array.isArray(raw.sections) ? raw.sections : [];

  const sections: Section[] = sectionsInput
    .filter((section): section is Record<string, unknown> => !!section && typeof section === "object")
    .map((item) => {
      const type = typeof item.type === "string" ? item.type : "";
      const id = typeof item.id === "string" && item.id.trim() ? item.id : newSectionId();

      if (type === "hero") {
        return {
          id,
          type: "hero",
          headline: typeof item.headline === "string" ? item.headline : "",
          subheadline: typeof item.subheadline === "string" ? item.subheadline : "",
          cta: typeof item.cta === "string" ? item.cta : ""
        };
      }
      if (
        type === "features" ||
        type === "pricing" ||
        type === "testimonials" ||
        type === "gallery" ||
        type === "faq" ||
        type === "stats"
      ) {
        return {
          id,
          type,
          items: toStringList(item.items)
        };
      }
      if (type === "cta") {
        return {
          id,
          type: "cta",
          headline: typeof item.headline === "string" ? item.headline : "",
          cta: typeof item.cta === "string" ? item.cta : ""
        };
      }
      if (type === "footer") {
        return {
          id,
          type: "footer",
          text: typeof item.text === "string" ? item.text : "",
          links: toStringList(item.links)
        };
      }
      return {
        id,
        type: type || "unknown"
      };
    })
    .filter((section) =>
      SUPPORTED_SECTION_TYPES.includes(section.type as (typeof SUPPORTED_SECTION_TYPES)[number])
    );

  return {
    title:
      typeof raw.title === "string"
        ? raw.title
        : typeof raw.pageTitle === "string"
          ? raw.pageTitle
          : DEFAULT_LAYOUT.title,
    designSystem: coerceDesignSystem(raw.designSystem, options?.promptHint),
    sections: sections.length > 0 ? sections : DEFAULT_LAYOUT.sections
  };
}
