"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Phone } from "lucide-react";
import Image from "next/image";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitReveal } from "@/components/motion/split-reveal";
import { contact, doctor } from "@/lib/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const specs = ["Comprehensive Ophthalmology", "Cataract Surgery", "Laser Procedures"];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);


  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Introduction"
      className="relative isolate min-h-[100svh] overflow-hidden bg-paper text-ink"
    >
      <div className="container relative z-10 grid min-h-[100svh] items-center gap-12 pb-12 pt-28 md:grid-cols-12 md:gap-10 md:pb-32 md:pt-32">
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="flex flex-col md:col-span-7"
      >
        {/* Entrance runs in CSS (transform only) so this text paints with the HTML, before
            hydration. The old opacity fade held the LCP paragraph back until JS ran. */}
        <p style={{ animationDelay: "0.1s" }} className="animate-hero-rise motion-reduce:animate-none eyebrow mb-6 flex items-center gap-3 text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {doctor.title} / Metro Manila
        </p>

        <SplitReveal
          as="h1"
          immediate
          delay={0.2}
          stagger={0.09}
          text={`Jomel G.\n_Lapides_`}
          className="font-display text-[clamp(3rem,8vw,7.6rem)] font-bold leading-[0.98] tracking-[-0.04em]"
        />

        <p style={{ animationDelay: "0.55s" }} className="animate-hero-rise motion-reduce:animate-none mt-4 text-base font-medium tracking-[0.04em] text-ink-soft">
          {doctor.postNominals}
        </p>

        <p style={{ animationDelay: "0.7s" }} className="animate-hero-rise motion-reduce:animate-none mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft md:text-lg">
          Board-certified ophthalmologist providing patient-centered eye care with expertise in advanced
          surgical procedures and comprehensive eye health solutions.
        </p>

        <div style={{ animationDelay: "0.85s" }} className="animate-hero-rise motion-reduce:animate-none mt-8 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href="#contact"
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
        </div>
      </motion.div>

      <figure
        style={{ animationDelay: "0.4s" }}
        className="animate-hero-rise motion-reduce:animate-none md:col-span-5"
      >
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-sm bg-mist md:max-h-[70svh] md:max-w-none">
          <Image
            src="/jomellapides-operating.jpeg"
            alt="Dr. Jomel Lapides performing eye surgery"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="eyebrow mt-4 flex justify-between text-ink-soft">
          <span>Dr. Lapides</span>
          <span>Cataract &amp; laser surgery</span>
        </figcaption>
      </figure>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-ink/10 md:block">
        <div className="container flex items-center justify-between py-5">
          <ul className="flex gap-10">
            {specs.map((s, i) => (
              <li
                key={s}
                style={{ animationDelay: `${1 + i * 0.1}s` }}
                className="eyebrow flex animate-hero-rise gap-3 text-ink-soft motion-reduce:animate-none"
              >
                <span className="text-signal">0{i + 1}</span>
                {s}
              </li>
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
