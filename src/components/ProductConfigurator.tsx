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
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {options.map((swatch) => {
          const isSelected = selected === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => onSelect(swatch.id)}
              title={swatch.name[locale]}
              aria-label={swatch.name[locale]}
              className={`h-8 w-8 rounded-full border transition-transform ${
                isSelected
                  ? "scale-110 border-charcoal ring-2 ring-charcoal/25 ring-offset-2 ring-offset-bone"
                  : "border-taupe/50 hover:scale-105"
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          );
        })}
        <button
          type="button"
          onClick={() => onSelect("custom")}
          className={`rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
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
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}) {
  const { addItem } = useCart();

  const availableRattan = rattanSwatches.filter((s) =>
    product.rattanOptions.includes(s.id),
  );
  const availableFabric = fabricSwatches.filter((s) =>
    product.fabricOptions.includes(s.id),
  );

  const [rattanId, setRattanId] = useState(
    availableRattan[0]?.id ?? "custom",
  );
  const [fabricId, setFabricId] = useState(
    availableFabric[0]?.id ?? "custom",
  );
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
        <label className="eyebrow block">{dict.product.notes}</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={dict.product.notesPlaceholder}
          className="field"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex min-h-[44px] items-center gap-4 rounded-[8px] border border-charcoal/20 px-4 text-sm tabular-nums">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="px-1 transition-colors duration-150 hover:text-clay"
          >
            −
          </button>
          <span className="min-w-4 text-center">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
            className="px-1 transition-colors duration-150 hover:text-clay"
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
    </div>
  );
}
