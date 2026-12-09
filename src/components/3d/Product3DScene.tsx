"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Pause, Play, RotateCcw } from "lucide-react";
import { FurnitureModel } from "./FurnitureModels";

type Props = {
  slug: string;
  rattanHex: string;
  fabricHex: string;
  modelSrc?: string;
  scale?: number;
  cameraPosition?: [number, number, number];
  labels: {
    resetView: string;
    autoRotate: string;
    dragHint: string;
    previewNote: string;
  };
};

function detectGpuTier(): "low" | "mid" | "high" {
  if (typeof window === "undefined") return "high";
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return "low";
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      return navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
        ? "low"
        : "mid";
    }
    return "high";
  } catch {
    return "mid";
  }
}

export default function Product3DScene({
  slug,
  rattanHex,
  fabricHex,
  modelSrc,
  scale = 1,
  cameraPosition = [1.9, 1.35, 2.5],
  labels,
}: Props) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [gpuTier] = useState<"low" | "mid" | "high">(() => detectGpuTier());
  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => e.preventDefault();
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  const dpr = useMemo<[number, number] | number>(() => {
    if (gpuTier === "low") return 1;
    if (gpuTier === "mid") return [1, 1.2];
    return [1, 1.5];
  }, [gpuTier]);

  const handleReset = () => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    ctrl.object.position.set(...cameraPosition);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  };

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand touch-none overscroll-contain"
      >
        <Canvas
          camera={{ position: cameraPosition, fov: 40 }}
          dpr={dpr}
          gl={{
            antialias: gpuTier !== "low",
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <hemisphereLight args={["#fffaf0", "#cfc5b4", 0.65]} />
            <directionalLight
              position={[4, 6, 4]}
              intensity={1.15}
              color="#fff8ee"
            />
            <directionalLight
              position={[-4, 3, -3]}
              intensity={0.45}
              color="#f3ece2"
            />
            <Environment resolution={64}>
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#fff6e8"
                position={[0, 4, 3]}
                scale={[6, 3, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={0.9}
                color="#efe6d8"
                position={[-4, 2, -2]}
                scale={[4, 3, 1]}
                target={[0, 0, 0]}
              />
            </Environment>

            <FurnitureModel
              slug={slug}
              rattanHex={rattanHex}
              fabricHex={fabricHex}
              modelSrc={modelSrc}
              scale={scale}
            />

            <ContactShadows
              position={[0, -0.66, 0]}
              opacity={0.32}
              scale={4.5}
              blur={2.2}
              far={2.5}
              color="#1b1814"
            />

            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              enableZoom
              enableDamping
              dampingFactor={0.08}
              autoRotate={autoRotate}
              autoRotateSpeed={gpuTier === "low" ? 0.5 : 1.0}
              minDistance={2.0}
              maxDistance={6.0}
              maxPolarAngle={Math.PI * 0.49}
            />
          </Suspense>
        </Canvas>

        {/* Quiet 44px touch controls */}
        <div className="absolute right-3 top-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={labels.autoRotate}
            title={labels.autoRotate}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-charcoal/15 bg-bone/90 px-3 text-xs font-medium text-charcoal backdrop-blur-sm transition-colors duration-150 hover:bg-bone"
          >
            {autoRotate ? (
              <Pause size={16} strokeWidth={1.5} />
            ) : (
              <Play size={16} strokeWidth={1.5} />
            )}
            <span className="hidden sm:inline">{labels.autoRotate}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label={labels.resetView}
            title={labels.resetView}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-charcoal/15 bg-bone/90 px-3 text-xs font-medium text-charcoal backdrop-blur-sm transition-colors duration-150 hover:bg-bone"
          >
            <RotateCcw size={16} strokeWidth={1.5} />
            <span className="hidden sm:inline">{labels.resetView}</span>
          </button>
        </div>

        <p className="pointer-events-none absolute inset-x-4 bottom-3 text-center text-xs text-taupe">
          {labels.dragHint}
        </p>
      </div>

      {!modelSrc && (
        <p className="text-xs text-taupe">{labels.previewNote}</p>
      )}
    </div>
  );
}
