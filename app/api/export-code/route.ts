import { NextResponse } from "next/server";
import JSZip from "jszip";

import { generateCodeExport, type ExportFormat } from "@/lib/code-generator";
import { coerceDesignSystem, coerceWebsiteLayout, type DesignSystem, type PageLayout } from "@/lib/layout";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      layout?: PageLayout;
      designSystem?: DesignSystem;
      format?: ExportFormat;
    };

    if (!body.layout || typeof body.layout !== "object") {
      return NextResponse.json({ error: "layout is required." }, { status: 400 });
    }
    if (!body.designSystem || typeof body.designSystem !== "object") {
      return NextResponse.json({ error: "designSystem is required." }, { status: 400 });
    }
    if (!body.format || !["nextjs", "html", "react"].includes(body.format)) {
      return NextResponse.json({ error: "Unsupported format." }, { status: 400 });
    }

    const layout = coerceWebsiteLayout(body.layout, {
      fallbackDesignSystem: coerceDesignSystem(body.designSystem)
    });
    const designSystem = coerceDesignSystem(body.designSystem);

    const result = generateCodeExport(layout, designSystem, body.format);
    const zip = new JSZip();

    Object.entries(result.files).forEach(([path, content]) => {
      zip.file(path, content);
    });

    const zipBuffer = await zip.generateAsync({ type: "arraybuffer" });
    const zipBlob = new Blob([zipBuffer], { type: "application/zip" });

    return new Response(zipBlob, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="generated-site.zip"'
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Export failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
