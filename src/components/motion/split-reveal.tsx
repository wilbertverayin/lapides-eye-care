"use client";

import { Fragment } from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p";

type SplitRevealProps = {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
};

const word: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: (i: { delay: number }) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: i.delay },
  }),
};

export function SplitReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: SplitRevealProps) {
  const Component = as;
  const lines = text.split("\n");
  let index = 0;
  let inItalic = false;

  return (
    <Component className={className}>
      <span className="sr-only">{text.replace(/\n/g, " ").replace(/_/g, "")}</span>
      {/* `immediate` (the hero) animates in CSS so the words run from the first paint,
          not after hydration; scroll-triggered reveals keep using motion. */}
      <motion.span
        aria-hidden="true"
        className="block"
        {...(immediate
          ? {}
          : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } })}
      >
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.split(" ").map((token, wordIndex) => {
              if (token.startsWith("_")) inItalic = true;
              const italic = inItalic;
              if (token.endsWith("_")) inItalic = false;
              const clean = token.replace(/_/g, "");
              const order = index++;
              return (
                <Fragment key={wordIndex}>
                  {wordIndex > 0 && " "}
                  <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] pr-[0.04em] align-bottom">
                    {immediate ? (
                      <span
                        className={cn(
                          "inline-block animate-hero-word motion-reduce:animate-none",
                          italic && "text-[hsl(var(--hl))]"
                        )}
                        style={{ animationDelay: `${delay + order * stagger}s` }}
                      >
                        {clean}
                      </span>
                    ) : (
                      <motion.span
                        data-reveal
                        className={cn(
                          "inline-block will-change-transform",
                          italic && "text-[hsl(var(--hl))]"
                        )}
                        variants={word}
                        custom={{ delay: delay + order * stagger }}
                      >
                        {clean}
                      </motion.span>
                    )}
                  </span>
                </Fragment>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
