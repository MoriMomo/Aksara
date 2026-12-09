"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type ModelProps = {
  slug: string;
  rattanHex: string;
  fabricHex: string;
  modelSrc?: string;
  scale?: number;
};

/** Smoothly lerps a Three.js MeshStandardMaterial color toward hex on swatch changes. */
function useLerpStandardMaterial(hex: string, roughness: number) {
  const target = useMemo(() => new THREE.Color(hex), [hex]);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: hex, roughness }),
    // Create once and smoothly lerp color in useFrame
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roughness],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    material.color.lerp(target, 1 - Math.exp(-delta * 8));
  });

  return material;
}

function LoadedGlbModel({
  src,
  scale = 1,
  rattanHex,
  fabricHex,
}: {
  src: string;
  scale?: number;
  rattanHex: string;
  fabricHex: string;
}) {
  const { scene } = useGLTF(src);
  const rattanTarget = useMemo(() => new THREE.Color(rattanHex), [rattanHex]);
  const fabricTarget = useMemo(() => new THREE.Color(fabricHex), [fabricHex]);
  const rattanMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const fabricMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  const { copy, allCloned } = useMemo(() => {
    const clonedScene = scene.clone(true);
    const rattanMats: THREE.MeshStandardMaterial[] = [];
    const fabricMats: THREE.MeshStandardMaterial[] = [];
    const created: THREE.Material[] = [];

    clonedScene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const name = mesh.name.toLowerCase();
      const mat = (
        Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
      ) as THREE.MeshStandardMaterial;

      if (typeof mat?.clone !== "function") return;
      const clonedMat = mat.clone();
      created.push(clonedMat);

      if (/rattan|frame|wood|leg|cane/.test(name)) {
        rattanMats.push(clonedMat);
      } else if (/fabric|cushion|seat|pillow|upholstery/.test(name)) {
        fabricMats.push(clonedMat);
      }
      mesh.material = clonedMat;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    });

    return { copy: clonedScene, allCloned: created, rattanMats, fabricMats };
  }, [scene]);

  useEffect(() => {
    rattanMatsRef.current = [];
    fabricMatsRef.current = [];
    copy.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const name = mesh.name.toLowerCase();
      if (/rattan|frame|wood|leg|cane/.test(name)) rattanMatsRef.current.push(mat);
      else if (/fabric|cushion|seat|pillow|upholstery/.test(name))
        fabricMatsRef.current.push(mat);
    });
    return () => {
      allCloned.forEach((m) => m.dispose());
    };
  }, [copy, allCloned]);

  useFrame((_, delta) => {
    const alpha = 1 - Math.exp(-delta * 8);
    rattanMatsRef.current.forEach((m) => m.color.lerp(rattanTarget, alpha));
    fabricMatsRef.current.forEach((m) => m.color.lerp(fabricTarget, alpha));
  });

  return (
    <group scale={scale}>
      <primitive object={copy} />
    </group>
  );
}

/** Akarsa Lounge Chair: curved rattan spindle back, bundled legs, woven seat cushion. */
function AkarsaPreview({
  rattanHex,
  fabricHex,
}: {
  rattanHex: string;
  fabricHex: string;
}) {
  const spindleAngles = [-0.65, -0.48, -0.32, -0.16, 0, 0.16, 0.32, 0.48, 0.65];
  const rattanMat = useLerpStandardMaterial(rattanHex, 0.72);
  const fabricMat = useLerpStandardMaterial(fabricHex, 0.9);

  return (
    <group position={[0, -0.55, 0]}>
      {/* Seat frame ring */}
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]} material={rattanMat}>
        <torusGeometry args={[0.52, 0.035, 14, 36]} />
      </mesh>

      {/* Seat cushion */}
      <mesh position={[0, 0.48, 0.02]} scale={[1, 0.24, 0.96]} material={fabricMat}>
        <cylinderGeometry args={[0.48, 0.5, 0.45, 32]} />
      </mesh>

      {/* Arched backrest hoop */}
      <mesh position={[0, 0.88, -0.36]} rotation={[0.14, 0, 0]} material={rattanMat}>
        <torusGeometry args={[0.5, 0.032, 14, 36, Math.PI]} />
      </mesh>

      {/* Backrest rattan spindles */}
      {spindleAngles.map((angle) => {
        const x = Math.sin(angle) * 0.48;
        const z = -Math.cos(angle) * 0.12 - 0.34;
        const h = 0.44 + Math.cos(angle) * 0.44;
        return (
          <mesh
            key={angle}
            position={[x, 0.44 + h / 2, z]}
            rotation={[0.14, 0, -angle * 0.08]}
          >
            <cylinderGeometry args={[0.012, 0.012, h, 10]} />
            <meshStandardMaterial color="#D5B88E" roughness={0.75} />
          </mesh>
        );
      })}

      {/* 4 tapered bundled legs */}
      {[
        [-0.38, 0.2, 0.34, 0.12, 0.08],
        [0.38, 0.2, 0.34, 0.12, -0.08],
        [-0.38, 0.2, -0.34, -0.12, 0.08],
        [0.38, 0.2, -0.34, -0.12, -0.08],
      ].map(([x, y, z, rx, rz], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[rx, 0, rz]} material={rattanMat}>
          <cylinderGeometry args={[0.034, 0.026, 0.44, 14]} />
        </mesh>
      ))}
    </group>
  );
}

/** Orlo Armchair: stained ash frame, round side discs, brass spindles, leather pocket. */
function OrloPreview({
  rattanHex,
  fabricHex,
}: {
  rattanHex: string;
  fabricHex: string;
}) {
  const woodMat = useLerpStandardMaterial(rattanHex, 0.65);
  const fabricMat = useLerpStandardMaterial(fabricHex, 0.92);

  return (
    <group position={[0, -0.55, 0]}>
      {/* Seat & backrest cushions */}
      <mesh position={[0, 0.48, 0.04]} material={fabricMat}>
        <boxGeometry args={[0.88, 0.18, 0.86]} />
      </mesh>
      <mesh position={[0, 0.88, -0.32]} rotation={[-0.14, 0, 0]} material={fabricMat}>
        <boxGeometry args={[0.82, 0.62, 0.18]} />
      </mesh>

      {/* Twin signature round side wood discs */}
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 0.38, 0.02]} rotation={[0, 0, Math.PI / 2]} material={woodMat}>
          <cylinderGeometry args={[0.3, 0.3, 0.045, 32]} />
        </mesh>
      ))}

      {/* Armrests & vertical brass spindles */}
      {[-0.48, 0.48].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.72, 0.02]} material={woodMat}>
            <boxGeometry args={[0.07, 0.05, 0.88]} />
          </mesh>
          {[-0.22, 0.22].map((z) => (
            <mesh key={z} position={[x, 0.56, z]}>
              <cylinderGeometry args={[0.014, 0.014, 0.32, 12]} />
              <meshStandardMaterial color="#C4A052" roughness={0.35} metalness={0.65} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Leather magazine pocket on right side */}
      <mesh position={[0.53, 0.44, 0.05]}>
        <boxGeometry args={[0.04, 0.34, 0.44]} />
        <meshStandardMaterial color="#6B442A" roughness={0.78} />
      </mesh>

      {/* 4 ash legs */}
      {[
        [-0.44, 0.18, 0.36],
        [0.44, 0.18, 0.36],
        [-0.44, 0.18, -0.36],
        [0.44, 0.18, -0.36],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} material={woodMat}>
          <cylinderGeometry args={[0.032, 0.024, 0.38, 12]} />
        </mesh>
      ))}
    </group>
  );
}

/** Block Stool & Side Table: black arched base, magazine slot, geometric block top. */
function StoolPreview({
  rattanHex,
  fabricHex,
}: {
  rattanHex: string;
  fabricHex: string;
}) {
  const bandMat = useLerpStandardMaterial(rattanHex, 0.45);
  const topMat = useLerpStandardMaterial(fabricHex, 0.4);

  return (
    <group position={[0, -0.45, 0]}>
      {/* Black arched base legs */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.26, 0]}>
          <boxGeometry args={[0.14, 0.52, 0.56]} />
          <meshStandardMaterial color="#1E1C1A" roughness={0.38} />
        </mesh>
      ))}

      {/* Geometric middle band (tinted with selected colors) */}
      <mesh position={[0, 0.52, 0]} material={bandMat}>
        <boxGeometry args={[0.76, 0.16, 0.62]} />
      </mesh>

      {/* Top slab */}
      <mesh position={[0, 0.65, 0]} material={topMat}>
        <boxGeometry args={[0.82, 0.1, 0.66]} />
      </mesh>
    </group>
  );
}

/** Pagoda Café Kiosk: tiled roof, slatted timber counter, gold lattice medallions. */
function PagodaPreview({
  rattanHex,
  fabricHex,
}: {
  rattanHex: string;
  fabricHex: string;
}) {
  const wallMat = useLerpStandardMaterial(rattanHex, 0.75);
  const counterMat = useLerpStandardMaterial(fabricHex, 0.5);

  return (
    <group position={[0, -0.65, 0]}>
      {/* Counter base */}
      <mesh position={[0, 0.36, 0]} material={wallMat}>
        <boxGeometry args={[1.55, 0.72, 1.05]} />
      </mesh>

      {/* Counter top */}
      <mesh position={[0, 0.74, 0]} material={counterMat}>
        <boxGeometry args={[1.64, 0.06, 1.14]} />
      </mesh>

      {/* 4 corner posts */}
      {[
        [-0.72, 1.04, 0.48],
        [0.72, 1.04, 0.48],
        [-0.72, 1.04, -0.48],
        [0.72, 1.04, -0.48],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[0.07, 0.6, 0.07]} />
          <meshStandardMaterial color="#2A2622" roughness={0.7} />
        </mesh>
      ))}

      {/* Pitched pagoda roof */}
      <mesh position={[0, 1.48, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.38, 0.48, 4]} />
        <meshStandardMaterial color="#3B3937" roughness={0.65} />
      </mesh>

      {/* Gold lattice medallion + hanging lantern */}
      <mesh position={[0.42, 0.36, 0.54]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.03, 24]} />
        <meshStandardMaterial color="#C4A052" roughness={0.35} metalness={0.6} />
      </mesh>
      <mesh position={[-0.45, 1.15, 0.56]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#A94232" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function FurnitureModel({
  slug,
  rattanHex,
  fabricHex,
  modelSrc,
  scale = 1,
}: ModelProps) {
  if (modelSrc) {
    return (
      <LoadedGlbModel
        src={modelSrc}
        scale={scale}
        rattanHex={rattanHex}
        fabricHex={fabricHex}
      />
    );
  }

  switch (slug) {
    case "orlo-chair":
      return <OrloPreview rattanHex={rattanHex} fabricHex={fabricHex} />;
    case "memphis-stool":
      return <StoolPreview rattanHex={rattanHex} fabricHex={fabricHex} />;
    case "pagoda-kiosk":
      return <PagodaPreview rattanHex={rattanHex} fabricHex={fabricHex} />;
    case "akarsa-chair":
    default:
      return <AkarsaPreview rattanHex={rattanHex} fabricHex={fabricHex} />;
  }
}
