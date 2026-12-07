"use client";

import { useState } from "react";
import Image from "next/image";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand">
        <Image
          src={images[active]}
          alt={alt}
          fill
          preload={active === 0}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover mix-blend-multiply"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(idx)}
              className={`relative aspect-square overflow-hidden rounded-[8px] border bg-sand transition-opacity duration-150 ${
                idx === active
                  ? "border-charcoal opacity-100"
                  : "border-charcoal/10 opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${alt} ${idx + 1}`}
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
