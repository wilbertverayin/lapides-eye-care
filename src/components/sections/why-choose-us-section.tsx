"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const reasons = [
  {
    title: "Experience and Expertise",
    description: "With years of clinical experience in diagnosing and managing a wide range of eye conditions.",
  },
  {
    title: "Quality and Care",
    description: "We combine modern ophthalmic technology with heartfelt, personalized care for every patient.",
  },
  {
    title: "Tailored Eye Solutions",
    description: "From cataracts to diabetic retinopathy, your treatment plan is designed specifically for your needs.",
  },
  {
    title: "Convenience and Reliability",
    description: "On-time appointments, efficient processes, and a dedicated team. Your time and vision matter.",
  },
  {
    title: "Customer Satisfaction",
    description:
      "We’re proud of the trust patients place in us. Clear vision, clear communication, and caring service are our promise.",
  },
];

function Reason({ index, onActive }: { index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const r = reasons[index];

  return (
    <li ref={ref} className="border-t border-paper/15 py-10 md:flex md:min-h-[62vh] md:flex-col md:justify-center md:py-0">
      <motion.div
        data-reveal
        initial={{ opacity: 0.25 }}
        whileInView={{ opacity: 1 }}
        viewport={{ margin: "-35% 0px -35% 0px" }}
        transition={{ duration: 0.6 }}
      >
        <span className="tabular-nums text-sm text-glint">0{index + 1} / 05</span>
        <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">{r.title}</h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/70">{r.description}</p>
      </motion.div>
    </li>
  );
}

export default function WhyChooseUsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section id="why-us" className="grain on-ink relative bg-ink py-24 text-paper md:py-36">
      <div className="container">
        <SectionLabel index="03" label="Why choose us" className="text-paper/70" />
        <SplitReveal
          text={"Care, measured\nto _the patient._"}
          className="mt-10 max-w-4xl font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
        />

        <div ref={ref} className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-paper md:aspect-[5/4]">
                <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imageScale }}>
                  <Image
                    src="/slitlamp-blue.jpeg"
                    fill
                    alt="Slit lamp used for eye examinations"
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  aria-hidden="true"
                  style={reduce ? undefined : { rotate: ringRotate }}
                  className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border border-dashed border-ink/40"
                />
              </div>

              <div className="mt-6 hidden items-end justify-between md:flex" aria-hidden="true">
                <div className="relative h-[4.5rem] overflow-hidden font-display text-7xl leading-none">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      className="block"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="mb-2 w-1/2">
                  <div className="eyebrow mb-2 flex justify-between text-paper/60">
                    <span>Principles</span>
                    <span>05</span>
                  </div>
                  <div className="h-px w-full bg-paper/15">
                    <motion.div className="h-px origin-left bg-glint" style={{ scaleX: progress }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ol className="md:col-span-6 md:col-start-7">
            {reasons.map((_, i) => (
              <Reason key={i} index={i} onActive={setActive} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
