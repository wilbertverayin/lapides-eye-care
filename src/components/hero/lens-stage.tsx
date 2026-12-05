"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView, type MotionValue } from "motion/react";
import { LensFallback } from "@/components/hero/lens-fallback";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const LensScene = dynamic(() => import("@/components/hero/lens-scene"), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function LensStage({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = usePrefersReducedMotion();
  const inView = useInView(ref, { margin: "120px" });
  const [mode, setMode] = useState<"pending" | "static" | "webgl">("pending");
  const [lite, setLite] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) {
      setMode("static");
      return;
    }
    setLite(window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
    setMode(supportsWebGL() ? "webgl" : "static");
  }, [reduce]);

  useEffect(() => {
    if (mode !== "webgl") return;
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mode]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <LensFallback
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          mode === "webgl" && ready && "opacity-0"
        )}
      />
      {mode === "webgl" && (
        <LensScene
          progress={progress}
          pointer={pointer}
          active={inView}
          lite={lite}
          onReady={() => setReady(true)}
          className={cn("!absolute inset-0 opacity-0 transition-opacity duration-1000", ready && "opacity-100")}
        />
      )}
    </div>
  );
}
