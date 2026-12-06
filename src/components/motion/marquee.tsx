"use client";

import { useRef, type ReactNode } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const COPIES = 4;

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
  label: string;
};

export function Marquee({ children, speed = 1, className, label }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const hovered = useRef(false);
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (v) => `${wrap(-100 / COPIES, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    baseX.set(baseX.get() - speed * (delta / 1000) * (hovered.current ? 0.3 : 1));
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      className={cn("relative flex overflow-hidden whitespace-nowrap", className)}
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      <motion.div className="flex w-max shrink-0" style={{ x: reduce ? 0 : x }}>
        {Array.from({ length: COPIES }, (_, i) => (
          <div key={i} className="flex shrink-0 items-center" aria-hidden={i > 0 || undefined}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
