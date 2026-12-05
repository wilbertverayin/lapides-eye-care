"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { CustomCursor } from "@/components/motion/custom-cursor";

export function MotionProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, lerp: 0.11, autoRaf: true }} />
      {children}
      <CustomCursor />
    </MotionConfig>
  );
}
