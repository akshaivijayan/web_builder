import { type DesignSystem, type PageLayout, type Section } from "@/lib/layout";

export type ExportFormat = "nextjs" | "html" | "react";

type ExportResult = {
  files: Record<string, string>;
};

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cssVars(designSystem: DesignSystem): string {
  return `:root {
  --primary: ${designSystem.colors.primary};
  --secondary: ${designSystem.colors.secondary};
  --background: ${designSystem.colors.background};
  --surface: ${designSystem.colors.surface};
  --text-primary: ${designSystem.colors.textPrimary};
  --text-secondary: ${designSystem.colors.textSecondary};
  --font-heading: ${designSystem.typography.headingFont};
  --font-body: ${designSystem.typography.bodyFont};
  --radius: ${designSystem.radius};
}`;
}

function mapItems(items: unknown): string[] {
  return Array.isArray(items) ? items.map((item) => String(item)) : [];
}

function findSection(layout: PageLayout, type: string): Section | undefined {
  return layout.sections.find((section) => section.type === type);
}

export function generateHeroSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  return `<section ${klass}="py-24 text-center rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h1 ${klass}="text-5xl font-bold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}">${esc(section.headline)}</h1>
  <p ${klass}="mt-4 text-lg" style="${mode === "html" ? "color:var(--text-secondary);font-family:var(--font-body)" : ""}">${esc(section.subheadline)}</p>
  <button ${klass}="mt-6 px-6 py-3 rounded-lg" style="${mode === "html" ? "background:var(--primary);color:var(--background)" : ""}">
    ${esc(section.cta)}
  </button>
</section>`;
}

export function generateFeaturesSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map((item) => `    <li>${esc(item)}</li>`)
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>Features</h2>
  <ul ${klass}="mt-6 space-y-3 list-disc pl-6" style="${mode === "html" ? "color:var(--text-secondary)" : ""}>
${items}
  </ul>
</section>`;
}

export function generatePricingSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map(
      (item) =>
        `    <div ${klass}="rounded-[var(--radius)] border p-4" style="${
          mode === "html" ? "border-color:var(--secondary);background:var(--background)" : ""
        }">${esc(item)}</div>`
    )
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>Pricing</h2>
  <div ${klass}="mt-6 grid gap-4 md:grid-cols-3">
${items}
  </div>
</section>`;
}

export function generateFAQSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map(
      (item) =>
        `    <li ${klass}="rounded-[var(--radius)] border p-3" style="${
          mode === "html" ? "border-color:var(--secondary);background:var(--background)" : ""
        }">${esc(item)}</li>`
    )
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>FAQ</h2>
  <ul ${klass}="mt-6 space-y-3" style="${mode === "html" ? "color:var(--text-secondary)" : ""}>
${items}
  </ul>
</section>`;
}

export function generateGallerySection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map(
      (item) =>
        `    <div ${klass}="aspect-[4/3] rounded-[var(--radius)] border p-3" style="${
          mode === "html" ? "border-color:var(--secondary);background:var(--background)" : ""
        }">${esc(item)}</div>`
    )
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>Gallery</h2>
  <div ${klass}="mt-6 grid gap-4 md:grid-cols-2">
${items}
  </div>
</section>`;
}

export function generateStatsSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map(
      (item) =>
        `    <div ${klass}="rounded-[var(--radius)] border p-4 text-center font-semibold" style="${
          mode === "html" ? "border-color:var(--secondary);color:var(--text-primary)" : ""
        }">${esc(item)}</div>`
    )
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>Stats</h2>
  <div ${klass}="mt-6 grid gap-4 md:grid-cols-3">
${items}
  </div>
</section>`;
}

export function generateTestimonialsSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const items = mapItems(section.items)
    .map(
      (item) =>
        `    <blockquote ${klass}="rounded-[var(--radius)] border p-4" style="${
          mode === "html" ? "border-color:var(--secondary);background:var(--background)" : ""
        }">&ldquo;${esc(item)}&rdquo;</blockquote>`
    )
    .join("\n");
  return `<section ${klass}="py-16 rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>Testimonials</h2>
  <div ${klass}="mt-6 grid gap-4 md:grid-cols-2">
${items}
  </div>
</section>`;
}

export function generateCTASection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  return `<section ${klass}="py-16 text-center rounded-[var(--radius)] border" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface)" : ""}">
  <h2 ${klass}="text-3xl font-semibold" style="${mode === "html" ? "color:var(--text-primary);font-family:var(--font-heading)" : ""}>${esc(section.headline)}</h2>
  <button ${klass}="mt-6 px-6 py-3 rounded-lg" style="${mode === "html" ? "background:var(--primary);color:var(--background)" : ""}">
    ${esc(section.cta)}
  </button>
</section>`;
}

export function generateFooterSection(section: Section, mode: "html" | "react"): string {
  const klass = mode === "html" ? "class" : "className";
  const links = mapItems(section.links).map((link) => `<span>${esc(link)}</span>`).join(" ");
  return `<footer ${klass}="py-10 rounded-[var(--radius)] border text-sm" style="${mode === "html" ? "border-color:var(--secondary);background:var(--surface);color:var(--text-secondary)" : ""}">
  <p>${esc(section.text)}</p>
  <div ${klass}="mt-2 flex gap-3">${links}</div>
</footer>`;
}

function sectionToMarkup(section: Section, mode: "html" | "react"): string {
  if (section.type === "hero") return generateHeroSection(section, mode);
  if (section.type === "features") return generateFeaturesSection(section, mode);
  if (section.type === "pricing") return generatePricingSection(section, mode);
  if (section.type === "testimonials") return generateTestimonialsSection(section, mode);
  if (section.type === "gallery") return generateGallerySection(section, mode);
  if (section.type === "faq") return generateFAQSection(section, mode);
  if (section.type === "stats") return generateStatsSection(section, mode);
  if (section.type === "cta") return generateCTASection(section, mode);
  if (section.type === "footer") return generateFooterSection(section, mode);
  return generateFeaturesSection({ ...section, items: mapItems(section.items) }, mode);
}

function toReactJsx(markup: string): string {
  return markup
    .replace(/class=/g, "className=")
    .replace(/style="([^"]*)"/g, (_m, raw) => {
      if (!raw) return "";
      const parts = String(raw)
        .split(";")
        .map((v) => v.trim())
        .filter(Boolean)
        .map((v) => {
          const [k, val] = v.split(":");
          const key = k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          return `${key}: "${val.trim()}"`;
        });
      return parts.length > 0 ? `style={{ ${parts.join(", ")} }}` : "";
    });
}

function nextComponent(name: string, section: Section | undefined): string {
  const fallback: Section = section ?? { id: `${name.toLowerCase()}_1`, type: name.toLowerCase(), items: [] };
  const body = toReactJsx(sectionToMarkup(fallback, "react"));
  return `export default function ${name}() {
  return (
    <>
${body
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </>
  );
}
`;
}

function generateNextJsExport(layout: PageLayout, designSystem: DesignSystem): ExportResult {
  const sectionTypes = layout.sections.map((section) => section.type);
  const importMap: Record<string, string> = {
    hero: "Hero",
    features: "Features",
    pricing: "Pricing",
    faq: "FAQ",
    gallery: "Gallery",
    stats: "Stats",
    testimonials: "Testimonials",
    cta: "CTA",
    footer: "Footer"
  };

  const usedComponents = sectionTypes.map((type) => importMap[type]).filter(Boolean);
  const uniqueComponents = Array.from(new Set(usedComponents));
  const imports = uniqueComponents
    .map((component) => `import ${component} from "../components/${component}";`)
    .join("\n");
  const rendered = sectionTypes
    .map((type) => importMap[type])
    .filter(Boolean)
    .map((component) => `      <${component} />`)
    .join("\n");

  const files: Record<string, string> = {
    "exported-site/package.json": JSON.stringify(
      {
        name: "generated-site",
        private: true,
        scripts: {
          dev: "next dev",
          build: "next build",
          start: "next start"
        },
        dependencies: {
          next: "14.2.25",
          react: "^18.3.1",
          "react-dom": "^18.3.1"
        },
        devDependencies: {
          tailwindcss: "^3.4.15",
          postcss: "^8.4.49",
          autoprefixer: "^10.4.20"
        }
      },
      null,
      2
    ),
    "exported-site/tailwind.config.js": `module.exports = { content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"], theme: { extend: {} }, plugins: [] };`,
    "exported-site/postcss.config.js": `module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };`,
    "exported-site/next.config.js": `/** @type {import('next').NextConfig} */\nconst nextConfig = {};\nmodule.exports = nextConfig;`,
    "exported-site/styles/globals.css": `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n${cssVars(designSystem)}\n\nbody { background: var(--background); color: var(--text-primary); font-family: var(--font-body); }`,
    "exported-site/app/layout.tsx": `import "../styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
    "exported-site/app/page.tsx": `${imports}

export default function Page() {
  return (
    <main className="container mx-auto space-y-8 px-4 py-10">
${rendered}
    </main>
  );
}
`
  };

  const componentsToGenerate: Array<[string, string]> = [
    ["Hero", "hero"],
    ["Features", "features"],
    ["Pricing", "pricing"],
    ["FAQ", "faq"],
    ["Gallery", "gallery"],
    ["Stats", "stats"],
    ["Testimonials", "testimonials"],
    ["CTA", "cta"],
    ["Footer", "footer"]
  ];

  componentsToGenerate.forEach(([name, type]) => {
    files[`exported-site/components/${name}.tsx`] = nextComponent(name, findSection(layout, type));
  });

  return { files };
}

function generateHtmlExport(layout: PageLayout, designSystem: DesignSystem): ExportResult {
  const content = layout.sections.map((section) => sectionToMarkup(section, "html")).join("\n\n");
  return {
    files: {
      "exported-site/index.html": `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(layout.title)}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      ${cssVars(designSystem)}
      body { background: var(--background); color: var(--text-primary); font-family: var(--font-body); }
    </style>
  </head>
  <body>
    <main class="max-w-6xl mx-auto px-4 py-10 space-y-8">
${content
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </main>
  </body>
</html>`
    }
  };
}

function generateReactExport(layout: PageLayout, designSystem: DesignSystem): ExportResult {
  const files: Record<string, string> = {
    "exported-site/LandingPage.jsx": `import React from "react";
import Hero from "./Hero";
import Features from "./Features";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import Gallery from "./Gallery";
import Stats from "./Stats";
import Testimonials from "./Testimonials";
import CTA from "./CTA";
import Footer from "./Footer";
import "./design-system.css";

export default function LandingPage() {
  return (
    <main className="space-y-8">
${layout.sections
  .map((section) => {
    const map: Record<string, string> = {
      hero: "Hero",
      features: "Features",
      pricing: "Pricing",
      faq: "FAQ",
      gallery: "Gallery",
      stats: "Stats",
      testimonials: "Testimonials",
      cta: "CTA",
      footer: "Footer"
    };
    return map[section.type] ? `      <${map[section.type]} />` : "";
  })
  .filter(Boolean)
  .join("\n")}
    </main>
  );
}
`,
    "exported-site/design-system.css": `${cssVars(designSystem)}\nbody { background: var(--background); color: var(--text-primary); font-family: var(--font-body); }`
  };

  const componentsToGenerate: Array<[string, string]> = [
    ["Hero", "hero"],
    ["Features", "features"],
    ["Pricing", "pricing"],
    ["FAQ", "faq"],
    ["Gallery", "gallery"],
    ["Stats", "stats"],
    ["Testimonials", "testimonials"],
    ["CTA", "cta"],
    ["Footer", "footer"]
  ];
  componentsToGenerate.forEach(([name, type]) => {
    files[`exported-site/${name}.jsx`] = `import React from "react";

export default function ${name}() {
  return (
    <>
${toReactJsx(
  sectionToMarkup(
    findSection(layout, type) ?? { id: `${type}_1`, type, items: [], headline: "", subheadline: "", cta: "", text: "", links: [] },
    "react"
  )
)
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </>
  );
}
`;
  });
  return { files };
}

export function generateCodeExport(
  layout: PageLayout,
  designSystem: DesignSystem,
  format: ExportFormat
): ExportResult {
  if (format === "nextjs") return generateNextJsExport(layout, designSystem);
  if (format === "react") return generateReactExport(layout, designSystem);
  return generateHtmlExport(layout, designSystem);
}

export const SUPPORTED_EXPORT_FORMATS = ["nextjs", "html", "react"] as const;
export const FUTURE_EXPORT_FORMATS = ["vue", "svelte", "astro", "webflow"] as const;
