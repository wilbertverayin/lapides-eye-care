import { AlertTriangle, ArrowUpRight, Mail, Phone } from "lucide-react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { ContactForm } from "@/components/contact-form";
import { contact, officeHours } from "@/lib/site";

export default function ContactSection() {
  return (
    <section id="contact" className="grain on-ink relative overflow-hidden bg-ink py-24 text-paper md:py-36">
      <div className="container relative z-10">
        <SectionLabel index="06" label="Contact Us" className="text-paper/70" />

        <SplitReveal
          text={"Ready to take care\nof _your vision?_"}
          className="mt-10 max-w-5xl font-display text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
        />
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-paper/70">
          Get in touch to schedule your appointment.
        </p>

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-paper/10 md:mt-24 md:grid-cols-12">
          <div className="bg-ink p-6 md:col-span-7 md:p-10">
            <h3 className="eyebrow text-paper/60">Book Appointment</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/80">
              Send a request and the clinic will get back to you, or call or email the clinic directly.
            </p>
            <ContactForm />
            <p className="eyebrow mt-12 border-t border-paper/10 pt-10 text-paper/60">Prefer to call or email?</p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <Magnetic>
                <a
                  href={contact.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-paper/25 px-7 py-4 font-medium transition-colors hover:border-paper hover:bg-paper hover:text-ink sm:w-auto"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call {contact.phoneDisplay}
                </a>
              </Magnetic>
              <a
                href={contact.bookingHref}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-paper/25 px-7 py-4 transition-colors hover:border-paper hover:bg-paper/5"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                Email the clinic
              </a>
            </div>

            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-paper/60">Email</dt>
                <dd className="mt-1">
                  <a href={contact.emailHref} className="tap-link break-all text-lg md:text-xl">
                    <span className="link-underline">{contact.email}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Phone</dt>
                <dd className="mt-1">
                  <a href={contact.phoneHref} className="tap-link text-lg md:text-xl">
                    <span className="link-underline">{contact.phoneDisplay}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-10 bg-ink p-6 md:col-span-5 md:p-10">
            <div>
              <h3 className="eyebrow text-paper/60">Office Hours</h3>
              <ul className="mt-6">
                {officeHours.map((h) => (
                  <li key={h.day} className="flex items-baseline justify-between gap-4 border-b border-paper/10 py-3">
                    <span className="font-display text-xl">{h.day}</span>
                    <span className="text-right text-sm text-paper/70">{h.place}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-glint/40 p-5">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-glint" aria-hidden="true" />
                <h3 className="font-medium">Emergency Eye Care</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                For urgent eye care needs, please call our office number. We prioritize emergency cases and will do our
                best to accommodate you as soon as possible.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                For an eye injury, a chemical splash or sudden loss of vision, go to the nearest hospital emergency room
                right away.
              </p>
              <a href={contact.phoneHref} className="tap-link mt-2 gap-1 text-sm text-glint">
                <span className="link-underline">Call {contact.phoneDisplay}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
