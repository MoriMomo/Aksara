"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatIDR } from "@/lib/format";
import { buildOrderMessage, cartSubtotal, waLink } from "@/lib/whatsapp";
import { EASE_EDITORIAL, getGsap, prefersReducedMotion } from "@/lib/gsap";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function CartDrawer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { items, isOpen, closeCart, removeItem, updateQty } = useCart();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: EASE_EDITORIAL },
        );
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, ease: EASE_EDITORIAL, clearProps: "transform" },
        );
      }
    });
    return () => ctx.revert();
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cartSubtotal(items);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildOrderMessage(items, { name, address, city, note }, dict.wa);
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-bone text-charcoal shadow-2xl"
        aria-label={dict.cart.title}
      >
        <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
          <h2 className="font-serif text-2xl font-normal">
            {step === "cart" ? dict.cart.title : dict.cart.details}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="text-sm font-medium text-taupe transition-colors duration-150 hover:text-charcoal"
          >
            {dict.nav.close}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <p className="text-sm text-taupe">{dict.cart.empty}</p>
              <Link href={`/${locale}/shop`} onClick={closeCart} className="btn">
                {dict.cart.continue}
              </Link>
            </div>
          ) : step === "cart" ? (
            <ul className="divide-y divide-taupe/25">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[8px] border border-charcoal/8 bg-sand">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover mix-blend-multiply"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between text-sm">
                    <div>
                      <p className="font-serif text-lg leading-snug">{item.name}</p>
                      <p className="mt-1 text-xs text-taupe">
                        {dict.wa.rattan}: {item.rattan} · {dict.wa.fabric}: {item.fabric}
                      </p>
                      {item.note && (
                        <p className="mt-1 text-xs italic text-taupe">{item.note}</p>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3 rounded-[6px] border border-charcoal/20 px-2.5 py-1 text-xs tabular-nums">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="px-1 hover:text-clay"
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="px-1 hover:text-clay"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium tabular-nums">
                          {item.priceFrom !== null
                            ? formatIDR(item.priceFrom * item.qty)
                            : dict.shop.priceOnRequest}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="mt-0.5 text-[11px] text-taupe underline hover:text-charcoal"
                        >
                          {dict.cart.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="wa-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
              <div>
                <label className="eyebrow block">{dict.cart.name}</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label className="eyebrow block">{dict.cart.address}</label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label className="eyebrow block">{dict.cart.city}</label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label className="eyebrow block">{dict.cart.note}</label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="field resize-none"
                />
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-taupe/30 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow">{dict.cart.subtotal}</span>
              <span className="font-serif text-xl">
                {subtotal > 0 ? formatIDR(subtotal) : dict.shop.priceOnRequest}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-taupe">{dict.cart.subtotalNote}</p>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="btn btn-solid mt-5 w-full"
              >
                {dict.cart.checkout}
              </button>
            ) : (
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="btn flex-1 px-4"
                >
                  {dict.cart.back}
                </button>
                <button
                  type="submit"
                  form="wa-checkout-form"
                  className="btn btn-solid flex-1 px-4"
                >
                  {dict.cart.send}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
