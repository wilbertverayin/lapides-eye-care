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
    // Read the media query directly: on the hydration pass `reduce` is still the server value (false),
    // which used to start the three.js download for reduced-motion visitors too.
    const reduced = reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    const slow = Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    // Phones keep the SVG lens: the three.js scene costs seconds of main-thread work
    // on a mid-range phone for a hero that is mostly off screen after the first scroll.
    const phone = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || slow || phone || !supportsWebGL()) {
      setMode("static");
      return;
    }
    setLite(window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
    // The SVG lens is already on screen, so load the three.js scene once the page is idle
    // instead of competing with the first paint.
    const start = () => setMode("webgl");
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1200);
    return () => clearTimeout(id);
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
