"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import {
  fabricSwatches,
  findSwatch,
  rattanSwatches,
  type Swatch,
} from "@/content/swatches";
import type { Product } from "@/content/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatIDR } from "@/lib/format";
import { buildProductAskMessage, waLink } from "@/lib/whatsapp";

function SwatchRow({
  label,
  options,
  selected,
  customLabel,
  locale,
  onSelect,
}: {
  label: string;
  options: Swatch[];
  selected: string;
  customLabel: string;
  locale: Locale;
  onSelect: (id: string) => void;
}) {
  const activeSwatch = findSwatch(options, selected);
  const displayName =
    selected === "custom" ? customLabel : activeSwatch?.name[locale] ?? "";

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="eyebrow">{label}</span>
        <span className="text-xs text-charcoal">{displayName}</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {options.map((swatch) => {
          const isSelected = selected === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => onSelect(swatch.id)}
              title={swatch.name[locale]}
              aria-label={swatch.name[locale]}
              aria-pressed={isSelected}
              className="flex h-11 w-11 items-center justify-center rounded-full"
            >
              <span
                className={`block h-8 w-8 rounded-full border transition-transform duration-150 ${
                  isSelected
                    ? "scale-110 border-charcoal ring-2 ring-charcoal/25 ring-offset-2 ring-offset-bone"
                    : "border-taupe/50 hover:scale-105"
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onSelect("custom")}
          aria-pressed={selected === "custom"}
          className={`min-h-[44px] rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
            selected === "custom"
              ? "border-charcoal bg-charcoal text-bone"
              : "border-charcoal/20 text-charcoal hover:border-charcoal"
          }`}
        >
          {customLabel}
        </button>
      </div>
    </div>
  );
}

export function ProductConfigurator({
  product,
  locale,
  dict,
  rattanId: controlledRattanId,
  fabricId: controlledFabricId,
  onRattanChange,
  onFabricChange,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  rattanId?: string;
  fabricId?: string;
  onRattanChange?: (id: string) => void;
  onFabricChange?: (id: string) => void;
}) {
  const { addItem } = useCart();

  const availableRattan = rattanSwatches.filter((s) =>
    product.rattanOptions.includes(s.id),
  );
  const availableFabric = fabricSwatches.filter((s) =>
    product.fabricOptions.includes(s.id),
  );

  const [internalRattanId, setInternalRattanId] = useState(
    availableRattan[0]?.id ?? "custom",
  );
  const [internalFabricId, setInternalFabricId] = useState(
    availableFabric[0]?.id ?? "custom",
  );
  const rattanId = controlledRattanId ?? internalRattanId;
  const fabricId = controlledFabricId ?? internalFabricId;
  const setRattanId = onRattanChange ?? setInternalRattanId;
  const setFabricId = onFabricChange ?? setInternalFabricId;
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  const rattanName =
    rattanId === "custom"
      ? dict.product.customOther
      : findSwatch(availableRattan, rattanId)?.name[locale] ?? rattanId;
  const fabricName =
    fabricId === "custom"
      ? dict.product.customOther
      : findSwatch(availableFabric, fabricId)?.name[locale] ?? fabricId;

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: product.name[locale],
      priceFrom: product.priceFrom,
      rattan: rattanName,
      fabric: fabricName,
      qty,
      note: note.trim() || undefined,
      image: product.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="space-y-7">
      <SwatchRow
        label={dict.product.rattan}
        options={availableRattan}
        selected={rattanId}
        customLabel={dict.product.customOther}
        locale={locale}
        onSelect={setRattanId}
      />

      <SwatchRow
        label={dict.product.fabric}
        options={availableFabric}
        selected={fabricId}
        customLabel={dict.product.customOther}
        locale={locale}
        onSelect={setFabricId}
      />

      <div>
        <label htmlFor="product-notes" className="eyebrow block">
          {dict.product.notes}
        </label>
        <input
          id="product-notes"
          name="notes"
          autoComplete="off"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={dict.product.notesPlaceholder}
          className="field"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex min-h-[44px] items-center rounded-[8px] border border-charcoal/20 text-sm tabular-nums">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-11 w-11 items-center justify-center transition-colors duration-150 hover:text-clay"
          >
            −
          </button>
          <span className="min-w-6 text-center">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
            className="inline-flex h-11 w-11 items-center justify-center transition-colors duration-150 hover:text-clay"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-solid flex-1"
        >
          {added ? dict.product.added : dict.product.addToCart}
        </button>
      </div>

      <a
        href={waLink(buildProductAskMessage(product.name[locale], dict.wa))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn w-full"
      >
        {dict.product.askWhatsApp}
      </a>

      {/* Mobile sticky bottom price + Add to cart bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-charcoal/10 bg-bone/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs text-taupe">{product.name[locale]}</p>
          <p className="text-sm font-medium text-charcoal tabular-nums">
            {product.priceFrom !== null
              ? `${dict.shop.priceFrom} ${formatIDR(product.priceFrom * qty)}`
              : dict.shop.priceOnRequest}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-solid shrink-0 px-5"
        >
          {added ? dict.product.added : dict.product.addToCart}
        </button>
      </div>
    </div>
  );
}
