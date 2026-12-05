"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { services } from "@/lib/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ServicesSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section id="services" className="relative bg-white pb-24 md:pb-36">
      <div className="container">
        <div className="grid gap-8 border-t border-ink/15 pt-24 md:grid-cols-12 md:pt-36">
          <div className="md:col-span-5">
            <SectionLabel index="02" label="Services Offered" />
          </div>
          <div className="md:col-span-7">
            <SplitReveal
              text={"From first exam\nto _surgery._"}
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em]"
            />
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              Comprehensive eye care services designed to meet all your vision and eye health needs.
            </p>
          </div>
        </div>

        <div
          ref={listRef}
          className="relative mt-16 md:mt-24"
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
        >
        <ol className="border-t border-ink">
          {services.map((service, i) => (
            <motion.li
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: i * 0.05 }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group relative grid gap-6 border-b border-ink/20 py-8 md:grid-cols-12 md:gap-10 md:py-12"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-optic group-hover:scale-y-100"
              />
              <span className="relative font-mono text-sm text-ink-soft transition-colors duration-500 group-hover:text-glint md:col-span-1 md:pt-3">
                0{i + 1}
              </span>
              <div className="relative md:col-span-6">
                <h3 className="font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.02em] transition-all duration-700 ease-optic group-hover:translate-x-3 group-hover:italic group-hover:text-paper">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-paper/75">
                  {service.description}
                </p>
              </div>
              <ul className="relative grid grid-cols-2 gap-x-6 gap-y-2 self-end text-sm text-ink-soft transition-colors duration-500 group-hover:text-paper/80 md:col-span-4 md:col-start-9 md:grid-cols-1">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="h-px w-3 bg-current" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
              style={{ x: sx, y: sy }}
            >
              <AnimatePresence>
                {active !== null && (
                  <motion.div
                    key={active}
                    className="absolute -left-36 -top-48 h-64 w-72 overflow-hidden rounded-sm"
                    initial={{ clipPath: "circle(0% at 50% 50%)", rotate: -6 }}
                    animate={{ clipPath: "circle(75% at 50% 50%)", rotate: 0 }}
                    exit={{ clipPath: "circle(0% at 50% 50%)", rotate: 6 }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <Image src={services[active].image} alt="" fill sizes="288px" className="object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
