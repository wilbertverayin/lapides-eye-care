"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type IrisRevealProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function IrisReveal({ src, alt, className, imageClassName, sizes, priority }: IrisRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(14% at 50% 50%)", "circle(80% at 50% 50%)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const ring = useTransform(scrollYProgress, [0, 0.9, 1], [1, 0.6, 0]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imageClassName)} />
        </motion.div>
      </motion.div>
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ opacity: ring }}
        >
          <div className="aspect-square w-[34%] rounded-full border border-ink/30" />
          <div className="absolute aspect-square w-[52%] rounded-full border border-dashed border-ink/20" />
        </motion.div>
      )}
    </div>
  );
}
