"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Box, Image as ImageIcon } from "lucide-react";
import type { Product } from "@/content/products";
import {
  fabricSwatches,
  findSwatch,
  rattanSwatches,
} from "@/content/swatches";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatIDR } from "@/lib/format";
import { ProductGallery } from "./ProductGallery";
import { ProductConfigurator } from "./ProductConfigurator";
import { WebGLBoundary } from "./3d/WebGLBoundary";

const Product3DScene = dynamic(() => import("./3d/Product3DScene"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-[12px] border border-charcoal/8 bg-sand text-sm text-taupe">
      Loading 3D…
    </div>
  ),
});

export function ProductDetailInteractive({
  product,
  locale,
  dict,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}) {
  const availableRattan = rattanSwatches.filter((s) =>
    product.rattanOptions.includes(s.id),
  );
  const availableFabric = fabricSwatches.filter((s) =>
    product.fabricOptions.includes(s.id),
  );

  const [view, setView] = useState<"photos" | "3d">("photos");
  const [rattanId, setRattanId] = useState(
    availableRattan[0]?.id ?? "custom",
  );
  const [fabricId, setFabricId] = useState(
    availableFabric[0]?.id ?? "custom",
  );

  const rattanHex =
    findSwatch(availableRattan, rattanId)?.hex ??
    availableRattan[0]?.hex ??
    "#D5B88E";
  const fabricHex =
    findSwatch(availableFabric, fabricId)?.hex ??
    availableFabric[0]?.hex ??
    "#C89D3C";

  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        {/* Photos / 3D segmented toggle */}
        <div className="mb-4 inline-flex rounded-[8px] border border-charcoal/15 bg-bone p-1">
          <button
            type="button"
            onClick={() => setView("photos")}
            aria-pressed={view === "photos"}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors duration-150 ${
              view === "photos"
                ? "bg-charcoal text-bone"
                : "text-taupe hover:text-charcoal"
            }`}
          >
            <ImageIcon size={18} strokeWidth={1.5} />
            <span>{dict.product.viewPhotos}</span>
          </button>
          <button
            type="button"
            onClick={() => setView("3d")}
            aria-pressed={view === "3d"}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors duration-150 ${
              view === "3d"
                ? "bg-charcoal text-bone"
                : "text-taupe hover:text-charcoal"
            }`}
          >
            <Box size={18} strokeWidth={1.5} />
            <span>{dict.product.view3d}</span>
          </button>
        </div>

        {view === "photos" ? (
          <ProductGallery images={product.images} alt={product.name[locale]} />
        ) : (
          <WebGLBoundary
            fallbackSrc={product.images[0]}
            fallbackAlt={product.name[locale]}
            fallbackMessage={dict.product.webglFallback}
          >
            <Product3DScene
              slug={product.slug}
              rattanHex={rattanHex}
              fabricHex={fabricHex}
              modelSrc={product.model3d?.src}
              scale={product.model3d?.scale}
              cameraPosition={product.model3d?.camera}
              labels={{
                resetView: dict.product.resetView,
                autoRotate: dict.product.autoRotate,
                dragHint: dict.product.dragHint,
                previewNote: dict.product.previewNote,
              }}
            />
          </WebGLBoundary>
        )}
      </div>

      <div className="lg:col-span-5">
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">
          {product.name[locale]}
        </h1>
        <p className="mt-2 text-base text-taupe">{product.tagline[locale]}</p>

        <p className="mt-6 font-serif text-2xl font-medium text-charcoal tabular-nums">
          {product.priceFrom !== null
            ? `${dict.shop.priceFrom} ${formatIDR(product.priceFrom)}`
            : dict.shop.priceOnRequest}
        </p>
        <p className="mt-1 text-sm font-medium text-clay">
          {dict.shop.commercialNote}
        </p>

        <p className="mt-6 text-base leading-relaxed text-charcoal/90">
          {product.description[locale]}
        </p>

        <div className="my-8 border-t border-charcoal/10 pt-8">
          <ProductConfigurator
            product={product}
            locale={locale}
            dict={dict}
            rattanId={rattanId}
            fabricId={fabricId}
            onRattanChange={setRattanId}
            onFabricChange={setFabricId}
          />
        </div>

        <div className="border-t border-charcoal/10 pt-8">
          <h2 className="eyebrow">{dict.product.specs}</h2>
          <dl className="mt-4 divide-y divide-charcoal/10 text-base">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-taupe">{dict.product.dimensions}</dt>
              <dd className="text-right tabular-nums">
                {product.specs.dimensions}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-taupe">{dict.product.weight}</dt>
              <dd className="text-right tabular-nums">
                {product.specs.weightKg} kg
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="shrink-0 text-taupe">{dict.product.material}</dt>
              <dd className="text-right">{product.specs.material[locale]}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-taupe">
            {dict.product.madeToOrder}
          </p>
        </div>
      </div>
    </div>
  );
}
