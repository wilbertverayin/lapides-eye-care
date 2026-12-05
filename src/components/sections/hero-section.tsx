"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Phone } from "lucide-react";
import { LensStage } from "@/components/hero/lens-stage";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitReveal } from "@/components/motion/split-reveal";
import { contact, doctor } from "@/lib/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const specs = ["Comprehensive Ophthalmology", "Cataract Surgery", "Laser Procedures"];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Introduction"
      className="relative isolate min-h-[100svh] overflow-hidden bg-paper text-ink"
    >
      <LensStage
        progress={scrollYProgress}
        className="absolute inset-x-0 top-14 h-[40svh] md:inset-y-0 md:left-auto md:right-0 md:top-0 md:h-auto md:w-[58%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper via-paper/50 to-transparent md:bg-gradient-to-r md:from-paper md:via-paper/70 md:to-transparent"
      />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="container relative z-10 flex min-h-[100svh] flex-col justify-start pb-10 pt-[calc(40svh+3rem)] md:justify-center md:pb-28 md:pt-32"
      >
        <motion.p {...fadeUp(0.1)} className="eyebrow mb-6 flex items-center gap-3 text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {doctor.title} / Metro Manila
        </motion.p>

        <SplitReveal
          as="h1"
          immediate
          delay={0.2}
          stagger={0.09}
          text={`Jomel G.\n_Lapides_`}
          className="font-display text-[clamp(3.4rem,10.5vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.035em]"
        />

        <motion.p {...fadeUp(0.55)} className="mt-4 font-mono text-sm tracking-[0.2em] text-ink-soft">
          {doctor.postNominals}
        </motion.p>

        <motion.p {...fadeUp(0.7)} className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft md:text-lg">
          Board-certified ophthalmologist providing patient-centered eye care with expertise in advanced
          surgical procedures and comprehensive eye health solutions.
        </motion.p>

        <motion.div {...fadeUp(0.85)} className="mt-8 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href="#contact"
              data-cursor="Book"
              className="group inline-flex items-center gap-3 rounded-full bg-signal py-4 pl-7 pr-5 text-base font-medium text-white shadow-[0_18px_40px_-18px_hsl(var(--signal))] transition-colors hover:bg-ink"
            >
              Book an appointment
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-signal transition-transform duration-500 ease-optic group-hover:rotate-[-45deg]">
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </Magnetic>
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-3 rounded-full border border-ink/20 bg-white/60 px-6 py-4 text-base text-ink transition-colors hover:border-ink"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {contact.phoneDisplay}
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-ink/10 md:block">
        <div className="container flex items-center justify-between py-5">
          <ul className="flex gap-10">
            {specs.map((s, i) => (
              <motion.li key={s} {...fadeUp(1 + i * 0.1)} className="eyebrow flex gap-3 text-ink-soft">
                <span className="text-signal">0{i + 1}</span>
                {s}
              </motion.li>
            ))}
          </ul>
          <div className="eyebrow flex items-center gap-3 text-ink-soft">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
              <span className="absolute inset-0 animate-scroll-cue bg-signal" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
