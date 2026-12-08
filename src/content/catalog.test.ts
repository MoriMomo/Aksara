import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import en from "../i18n/dictionaries/en.json";
import id from "../i18n/dictionaries/id.json";
import { formatIDR } from "../lib/format";
import { buildPageMetadata } from "../lib/seo";
import { products } from "./products";
import { fabricSwatches, findSwatch, rattanSwatches } from "./swatches";

function collectKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return collectKeys(v as Record<string, unknown>, next);
    }
    return [next];
  });
}

describe("catalog & i18n integrity", () => {
  it("every product image, hoverImage, and optional model3d.src exists in public/", () => {
    const publicDir = path.resolve(import.meta.dirname, "../../public");
    for (const p of products) {
      for (const img of [...p.images, p.hoverImage]) {
        const filePath = path.join(publicDir, img);
        expect(existsSync(filePath), `Missing image ${img}`).toBe(true);
      }
      if (p.model3d?.src) {
        const modelPath = path.join(publicDir, p.model3d.src);
        expect(existsSync(modelPath), `Missing 3D model ${p.model3d.src}`).toBe(true);
      }
    }
  });

  it("every product swatch option resolves in swatches.ts", () => {
    for (const p of products) {
      for (const r of p.rattanOptions) {
        expect(findSwatch(rattanSwatches, r), `Missing rattan swatch ${r}`).toBeDefined();
      }
      for (const f of p.fabricOptions) {
        expect(findSwatch(fabricSwatches, f), `Missing fabric swatch ${f}`).toBeDefined();
      }
    }
  });

  it("en.json and id.json have matching translation keys", () => {
    expect(collectKeys(en).sort()).toEqual(collectKeys(id).sort());
  });

  it("formatIDR formats Indonesian Rupiah cleanly", () => {
    expect(formatIDR(3850000)).toBe("Rp 3.850.000");
  });

  it("public/llms.txt exists and buildPageMetadata sets canonical + hreflang", () => {
    const llmsPath = path.resolve(import.meta.dirname, "../../public/llms.txt");
    expect(existsSync(llmsPath)).toBe(true);

    const meta = buildPageMetadata({
      locale: "id",
      path: "/shop",
      title: "Belanja",
      description: "Katalog furnitur",
    });
    expect(meta.alternates?.canonical).toBe("/id/shop");
    expect(meta.alternates?.languages?.en).toBe("/en/shop");
    expect(meta.alternates?.languages?.id).toBe("/id/shop");
  });
});
