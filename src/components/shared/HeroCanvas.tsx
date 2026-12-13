"use client";

import React, { Component, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppRuntime } from "@/lib/viewport";

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function SpatialField({
  count,
  reducedMotion,
  accentHex,
}: {
  count: number;
  reducedMotion: boolean;
  accentHex: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // Deterministic seeded spatial field so SSR/client frames never jump wildly
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 1.61803398875;
      const r = 4.2 + ((seed * 17) % 6.5);
      const theta = seed * 2.399963229728653;
      const y = (((i * 73) % 100) / 100 - 0.5) * 6.5;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r - 3;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.04;
    const pointerX = state.pointer.x * 0.14;
    const pointerY = state.pointer.y * 0.09;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerY,
      0.04
    );
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      pointerX,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color={accentHex}
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }
  return () => {};
}

export function HeroCanvas() {
  const { mounted, viewport, theme } = useAppRuntime();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  if (!mounted) return null;

  // Throttle particle count to 25% on mobile screens
  const nodeCount = viewport === "mobile" ? 36 : 144;
  const accentHex = theme === "light" ? "#1d4ed8" : "#4f8bff";

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-60"
    >
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            theme === "light"
              ? "radial-gradient(circle, rgba(29,78,216,0.12) 0%, rgba(2,132,199,0.03) 65%, transparent 100%)"
              : "radial-gradient(circle, rgba(79,139,255,0.16) 0%, rgba(125,211,252,0.04) 65%, transparent 100%)",
        }}
      />
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7], fov: 50 }}
          gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
          className="pointer-events-none h-full w-full"
        >
          <SpatialField
            count={nodeCount}
            reducedMotion={reducedMotion}
            accentHex={accentHex}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
