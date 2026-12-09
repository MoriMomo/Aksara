"use client";

import dynamic from "next/dynamic";

const HoloMosaic = dynamic(() => import("./HoloMosaic"), {
  ssr: false,
});

export function HeroHoloBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <HoloMosaic
        color="#1b1814"
        metalColor="#c8a97e"
        spectrum="warm"
        tileSize={1.2}
        gap={0.08}
        scatter={0.25}
        tilt={0.28}
        saturation={0.14}
        intensity={0.9}
        ripple={0.45}
        glitter={0.16}
        sheen={0.55}
        grain={0.05}
        speed={0.35}
        fade={0.35}
        opacity={0.22}
        dpr={1.5}
        intro
        mouseInteraction
        flipOnClick
      />
      <div className="absolute inset-0 bg-charcoal/45" aria-hidden="true" />
    </div>
  );
}
