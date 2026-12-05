"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { clinics, contact, week } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ScheduleSection() {
  const [selected, setSelected] = useState(1);
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const name = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Manila" }).format(new Date());
    const index = week.findIndex((d) => d.day === name);
    if (index < 0) return;
    setToday(index);
    if (week[index].clinic) setSelected(index);
  }, []);

  const day = week[selected];

  return (
    <section id="schedule" className="relative bg-white py-24 md:py-36">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="04" label="Clinic Schedule & Locations" />
          </div>
          <div className="md:col-span-7">
            <SplitReveal
              text={"Find Dr. Lapides\nacross _Metro Manila._"}
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em]"
            />
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              Find Dr. Lapides at multiple convenient locations throughout Metro Manila.
            </p>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-sm bg-ink text-paper md:mt-24">
          <div role="group" aria-label="Choose a day" className="grid grid-cols-7 border-b border-paper/10">
            {week.map((d, i) => {
              const open = Boolean(d.clinic);
              const isSelected = i === selected;
              return (
                <button
                  key={d.day}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="day-detail"
                  aria-label={`${d.day}${open ? "" : ", no clinic listed"}${today === i ? ", today" : ""}`}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 py-5 transition-colors md:py-7",
                    open ? "text-paper" : "text-paper/35",
                    !isSelected && "hover:bg-paper/5"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="day-pill"
                      className="absolute inset-1 rounded-sm bg-signal"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={cn("relative font-mono text-xs uppercase tracking-[0.16em] md:text-sm", isSelected && "text-white")}>
                    {d.short}
                  </span>
                  <span
                    className={cn(
                      "relative h-1.5 w-1.5 rounded-full",
                      open ? (isSelected ? "bg-white" : "bg-glint") : "border border-paper/30"
                    )}
                  />
                  {today === i && (
                    <span className={cn("eyebrow relative text-[0.6rem]", isSelected ? "text-white" : "text-paper/60")}>Today</span>
                  )}
                </button>
              );
            })}
          </div>

          <div id="day-detail" aria-live="polite" className="relative min-h-[15rem] p-6 md:min-h-[13rem] md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease }}
                className="grid gap-6 md:grid-cols-12 md:items-end"
              >
                <p className="font-display text-5xl italic tracking-[-0.02em] md:col-span-4 md:text-7xl">{day.day}</p>
                {day.clinic ? (
                  <div className="md:col-span-8">
                    <p className="font-display text-2xl md:text-4xl">{day.clinic}</p>
                    <p className="mt-2 text-paper/70 md:text-lg">{day.where}</p>
                    <p className="eyebrow mt-4 inline-flex items-center gap-2 text-glint">
                      <span className="h-1.5 w-1.5 rounded-full bg-glint" />
                      {day.detail}
                    </p>
                  </div>
                ) : (
                  <p className="text-paper/70 md:col-span-8 md:text-lg">No clinic is listed for this day.</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="mt-16 border-t border-ink md:mt-24">
          {clinics.map((clinic, i) => (
            <motion.li
              key={clinic.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
              className="grid gap-4 border-b border-ink/20 py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <div className="md:col-span-5">
                <p className="eyebrow text-ink-soft">{clinic.tag}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight tracking-[-0.01em] md:text-4xl">{clinic.name}</h3>
              </div>
              <div className="md:col-span-7">
              <dl className="grid gap-4 text-base sm:grid-cols-2 md:gap-8">
                <div>
                  <dt className="eyebrow text-ink-soft">Address</dt>
                  <dd className="mt-2 leading-relaxed">{clinic.address}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-soft">Schedule</dt>
                  <dd className="mt-2 leading-relaxed">{clinic.schedule}</dd>
                </div>
              </dl>
                {(clinic.note || clinic.mapQuery) && (
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {clinic.note && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm text-paper">
                        <span className="h-1.5 w-1.5 rounded-full bg-glint" aria-hidden="true" />
                        {clinic.note}
                      </span>
                    )}
                    {clinic.mapQuery && (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Map"
                        className="link-underline inline-flex items-center gap-1 text-sm font-medium"
                      >
                        Get directions
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(opens Google Maps in a new tab)</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <h3 className="font-display text-3xl tracking-[-0.01em] md:text-5xl">Need to Schedule an Appointment?</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
              Contact us directly to book your consultation at any of our convenient locations.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-6 md:items-end">
            <a href={contact.emailHref} className="link-underline inline-flex items-center gap-3 text-lg md:text-xl">
              <Mail className="h-5 w-5" aria-hidden="true" />
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="link-underline inline-flex items-center gap-3 text-lg md:text-xl">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
