"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { clinics, contact, week } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ScheduleSection() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const name = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Manila" }).format(new Date());
    const index = week.findIndex((d) => d.day === name);
    if (index >= 0) setToday(index);
  }, []);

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
              className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
            />
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              Find Dr. Lapides at multiple convenient locations throughout Metro Manila.
            </p>
          </div>
        </div>

        <ol
          aria-label="Weekly clinic schedule"
          className="mt-16 overflow-hidden rounded-md bg-ink text-paper md:mt-24 lg:grid lg:grid-cols-7"
        >
          {week.map((d, i) => {
            const isToday = today === i;
            return (
              <motion.li
                key={d.day}
                data-reveal
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease, delay: i * 0.05 }}
                className={cn(
                  "flex gap-5 border-b border-paper/10 px-5 py-5 last:border-b-0 lg:flex-col lg:gap-4 lg:border-b-0 lg:border-r lg:px-5 lg:py-7 lg:last:border-r-0",
                  isToday && "bg-signal text-white"
                )}
              >
                <div className="w-24 shrink-0 lg:w-auto">
                  <h3 className="font-display text-lg font-semibold">
                    <span className="lg:hidden">{d.day}</span>
                    <span className="hidden lg:inline">{d.short}</span>
                    {isToday && <span className="sr-only"> (today)</span>}
                  </h3>
                  {isToday && (
                    <span aria-hidden="true" className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-signal">
                      Today
                    </span>
                  )}
                </div>
                {d.clinic ? (
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold">{d.clinic}</p>
                    <p className={cn("mt-1", isToday ? "text-white" : "text-paper/75")}>{d.where}</p>
                    <p className={cn("mt-2 font-medium", isToday ? "text-white" : "text-glint")}>{d.detail}</p>
                  </div>
                ) : (
                  <p className={cn("text-sm", isToday ? "text-white" : "text-paper/55")}>No clinic</p>
                )}
              </motion.li>
            );
          })}
        </ol>

        <ul className="mt-16 border-t border-ink md:mt-24">
          {clinics.map((clinic, i) => (
            <motion.li
              key={clinic.name}
              data-reveal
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
                        className="tap-link gap-1 text-sm font-medium"
                      >
                        <span className="link-underline">Get directions</span>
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
          <div className="flex flex-col items-start gap-1 md:col-span-6 md:items-end">
            <a href={contact.emailHref} className="tap-link gap-3 text-lg md:text-xl">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span className="link-underline">{contact.email}</span>
            </a>
            <a href={contact.phoneHref} className="tap-link gap-3 text-lg md:text-xl">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span className="link-underline">{contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
