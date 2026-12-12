"use client";

import { motion } from "motion/react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { services } from "@/lib/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ServicesSection() {
  const reduce = usePrefersReducedMotion();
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
              className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
            />
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              Comprehensive eye care services designed to meet all your vision and eye health needs.
            </p>
          </div>
        </div>

        <ol className="mt-16 border-t border-ink md:mt-24">
          {services.map((service, i) => (
            <motion.li
              key={service.title}
              data-reveal
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: i * 0.05 }}
              // Lift through motion, not CSS: motion owns this element's transform for the reveal.
              whileHover={reduce ? undefined : { y: -8, scale: 1.015, transition: { duration: 0.3, ease } }}
              className="group relative grid gap-6 border-b border-ink/20 px-4 py-8 md:px-6 transition-[border-color,box-shadow,border-radius] duration-300 hover:z-10 hover:rounded-md hover:border-transparent hover:shadow-[0_24px_50px_-20px_hsl(var(--signal)/0.35)] hover:ring-1 hover:ring-signal/15 md:grid-cols-12 md:gap-10 md:py-12"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[hsl(214_90%_97%)] opacity-0 transition-[opacity,border-radius] duration-300 group-hover:rounded-md group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-3 left-0 w-1 origin-center scale-y-0 rounded-full bg-signal transition-transform duration-500 ease-optic group-hover:scale-y-100"
              />
              <span className="relative text-sm font-medium tabular-nums text-ink-soft transition-colors duration-500 group-hover:text-signal md:col-span-1 md:pt-3">
                0{i + 1}
              </span>
              <div className="relative md:col-span-6">
                <h3 className="font-display text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-[1.08] transition-colors duration-300 group-hover:text-signal">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
                  {service.description}
                </p>
              </div>
              <ul className="relative grid grid-cols-2 gap-x-6 gap-y-2 self-end text-sm text-ink-soft md:col-span-4 md:col-start-9 md:grid-cols-1">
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
      </div>
    </section>
  );
}
