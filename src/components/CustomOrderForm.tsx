"use client";

import { useState } from "react";
import { products } from "@/content/products";
import { fabricSwatches, rattanSwatches } from "@/content/swatches";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { buildCustomOrderMessage, waLink } from "@/lib/whatsapp";

export function CustomOrderForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [productName, setProductName] = useState(products[0].name[locale]);
  const [rattan, setRattan] = useState(rattanSwatches[0].name[locale]);
  const [fabric, setFabric] = useState(fabricSwatches[0].name[locale]);
  const [qty, setQty] = useState(1);
  const [details, setDetails] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildCustomOrderMessage(
      { productName, rattan, fabric, qty, details, customerName, city },
      dict.wa,
    );
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="eyebrow block">{dict.custom.product}</label>
        <select
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          className="field bg-bone"
        >
          {products.map((p) => (
            <option key={p.slug} value={p.name[locale]}>
              {p.name[locale]}
            </option>
          ))}
          <option value={dict.custom.productOther}>
            {dict.custom.productOther}
          </option>
        </select>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label className="eyebrow block">{dict.product.rattan}</label>
          <select
            value={rattan}
            onChange={(e) => setRattan(e.target.value)}
            className="field bg-bone"
          >
            {rattanSwatches.map((s) => (
              <option key={s.id} value={s.name[locale]}>
                {s.name[locale]}
              </option>
            ))}
            <option value={dict.product.customOther}>
              {dict.product.customOther}
            </option>
          </select>
        </div>

        <div>
          <label className="eyebrow block">{dict.product.fabric}</label>
          <select
            value={fabric}
            onChange={(e) => setFabric(e.target.value)}
            className="field bg-bone"
          >
            {fabricSwatches.map((s) => (
              <option key={s.id} value={s.name[locale]}>
                {s.name[locale]}
              </option>
            ))}
            <option value={dict.product.customOther}>
              {dict.product.customOther}
            </option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <label className="eyebrow block">{dict.custom.quantity}</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="field"
          />
        </div>
        <div>
          <label className="eyebrow block">{dict.cart.name}</label>
          <input
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="eyebrow block">{dict.cart.city}</label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="field"
          />
        </div>
      </div>

      <div>
        <label className="eyebrow block">{dict.custom.details}</label>
        <textarea
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={dict.custom.detailsPlaceholder}
          className="field resize-none"
        />
      </div>

      <button type="submit" className="btn btn-solid">
        {dict.custom.submit}
      </button>
    </form>
  );
}
