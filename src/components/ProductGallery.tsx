"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (idx: number) => {
    setActive(idx);
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== active && idx >= 0 && idx < images.length) {
      setActive(idx);
    }
  };

  return (
    <div>
      {/* Swipeable horizontal track on mobile, smooth scroll-to on desktop */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[12px] border border-charcoal/8 bg-sand"
      >
        {images.map((src, idx) => (
          <div
            key={src}
            className="relative aspect-[4/5] w-full shrink-0 snap-center"
          >
            <Image
              src={src}
              alt={idx === 0 ? `${alt} — studio view` : `${alt} — angle ${idx + 1}`}
              fill
              preload={idx === 0}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover mix-blend-multiply"
            />
          </div>
        ))}
      </div>

      {/* Mobile dots + counter */}
      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View image ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-150 ${
                  idx === active ? "w-5 bg-charcoal" : "w-2 bg-charcoal/25"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-taupe tabular-nums">
            {active + 1} / {images.length}
          </span>
        </div>
      )}

      {/* Desktop thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 hidden grid-cols-5 gap-3 md:grid">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(idx)}
              className={`relative aspect-square overflow-hidden rounded-[8px] border bg-sand transition-opacity duration-150 ${
                idx === active
                  ? "border-charcoal opacity-100"
                  : "border-charcoal/10 opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={idx === 0 ? `${alt} — studio view` : `${alt} — angle ${idx + 1}`}
                fill
                sizes="120px"
                className="object-cover mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
