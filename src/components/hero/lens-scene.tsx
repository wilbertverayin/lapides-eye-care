"use client";

import { useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { MotionValue } from "motion/react";

// Same as the rendered --paper background (hsl 214 78% 98%), so the canvas edge does not show.
const BG = "#F6F9FE";
const NAVY = "#0A2540";
const BLUE = "#0B63E5";
const SKY = "#7CB4FF";
const BLADES = 9;
const BLADE_W = 2.6;
const BLADE_H = 1.6;
const BARREL = 2.15;
const OUTER = BARREL + 0.65;

type Pointer = MutableRefObject<{ x: number; y: number }>;

type LensSceneProps = {
  progress: MotionValue<number>;
  pointer: Pointer;
  active: boolean;
  lite: boolean;
  onReady: () => void;
  className?: string;
};

function Ticks({ count = 120, radius = BARREL + 0.12 }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const major = i % 10 === 0;
      const len = major ? 0.26 : 0.11;
      dummy.position.set(Math.cos(a) * (radius + len / 2), Math.sin(a) * (radius + len / 2), 0);
      dummy.rotation.set(0, 0, a);
      dummy.scale.set(len, major ? 0.016 : 0.008, 0.01);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, radius]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={NAVY} toneMapped={false} transparent opacity={0.45} />
    </instancedMesh>
  );
}

function useGlowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.16, "rgba(124,180,255,1)");
      g.addColorStop(0.45, "rgba(11,99,229,0.75)");
      g.addColorStop(1, "rgba(11,99,229,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function Aperture({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null);
  const blades = useRef<THREE.Mesh[]>([]);
  const opening = useRef(1.2);
  const glow = useGlowTexture();
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const p = Math.min(progress.get() * 1.6, 1);
    const target = THREE.MathUtils.lerp(1.15, 0.6, p);
    opening.current = THREE.MathUtils.damp(opening.current, target, 3.5, delta);
    for (const blade of blades.current) {
      if (blade) blade.position.y = opening.current + BLADE_H / 2;
    }
    if (group.current) group.current.rotation.z += delta * 0.03;
    if (glowRef.current) {
      const s = 0.6 + opening.current * 1.1;
      glowRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <mesh ref={glowRef} position={[0, 0, -0.4]}>
        <circleGeometry args={[1.4, 64]} />
        <meshBasicMaterial map={glow} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      <group ref={group}>
        {Array.from({ length: BLADES }, (_, i) => (
          <group key={i} rotation={[0, 0, (i / BLADES) * Math.PI * 2]}>
            <mesh
              ref={(el) => {
                if (el) blades.current[i] = el;
              }}
              position={[0.45, 1.2 + BLADE_H / 2, i * 0.004]}
              rotation={[0, 0, 0.34]}
            >
              <planeGeometry args={[BLADE_W, BLADE_H]} />
              <meshStandardMaterial color="#1f5fc4" metalness={0.35} roughness={0.42} side={THREE.DoubleSide} />
              <mesh position={[0, -BLADE_H / 2 + 0.006, 0.001]}>
                <planeGeometry args={[BLADE_W, 0.012]} />
                <meshBasicMaterial color={SKY} toneMapped={false} transparent opacity={0.9} />
              </mesh>
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, 0, 0.08]}>
        <ringGeometry args={[BARREL, 9, 128]} />
        <meshBasicMaterial color={BG} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <torusGeometry args={[BARREL, 0.035, 16, 160]} />
        <meshStandardMaterial color="#b9cbe0" metalness={1} roughness={0.22} />
      </mesh>
      <group position={[0, 0, 0.1]}>
        <Ticks />
      </group>
      <mesh position={[0, 0, 0.1]}>
        <torusGeometry args={[BARREL + 0.62, 0.006, 8, 200]} />
        <meshBasicMaterial color={BLUE} toneMapped={false} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function FitCamera() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const { width, height } = useThree((s) => s.size);
  useLayoutEffect(() => {
    const aspect = width / Math.max(height, 1);
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    camera.position.z = (OUTER * 1.12) / Math.tan(half) / Math.min(1, aspect);
    camera.updateProjectionMatrix();
  }, [camera, width, height]);
  return null;
}

function Rig({ progress, pointer }: { progress: MotionValue<number>; pointer: Pointer }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const p = progress.get();
    const { x, y } = pointer.current;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, y * 0.06 - p * 0.2, 1.5, delta);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -x * 0.08, 1.5, delta);
  });
  return (
    <group ref={ref}>
      <Aperture progress={progress} />
    </group>
  );
}

export default function LensScene({ progress, pointer, active, lite, onReady, className }: LensSceneProps) {
  return (
    <Canvas
      className={className}
      aria-hidden="true"
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 9], fov: 38 }}
      gl={{ antialias: !lite, alpha: false, powerPreference: "high-performance" }}
      onCreated={() => onReady()}
    >
      <color attach="background" args={[BG]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Rig progress={progress} pointer={pointer} />
      <FitCamera />
      <Environment resolution={lite ? 128 : 256}>
        <color attach="background" args={["#cfe0f7"]} />
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color={BLUE} intensity={6} rotation-y={Math.PI / 2} position={[-0.1, -1, -5]} scale={6} />
          <Lightformer form="rect" intensity={3} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[50, 2, 1]} />
        </group>
      </Environment>
    </Canvas>
  );
}
