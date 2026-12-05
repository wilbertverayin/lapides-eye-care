import { contact, doctor, navLinks, officeHours } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="on-ink relative overflow-hidden bg-ink pb-28 pt-16 text-paper md:pb-10">
      <div className="container">
        <div className="grid gap-12 border-t border-paper/10 pt-12 md:grid-cols-12">
          <div className="space-y-2 md:col-span-4">
            <p className="font-display text-2xl">{doctor.fullName}</p>
            <p className="text-paper/70">{doctor.title}</p>
            <p className="text-paper/70">Comprehensive Ophthalmology | Laser &amp; Cataract Surgery</p>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-paper/60">Quick Contact</h2>
            <ul className="mt-2">
              <li>
                <a href={contact.emailHref} className="tap-link break-all text-paper/85 hover:text-paper">
                  <span className="link-underline">{contact.email}</span>
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="tap-link text-paper/85 hover:text-paper">
                  <span className="link-underline">{contact.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-paper/60">Clinic Hours</h2>
            <ul className="mt-4 space-y-1 text-sm text-paper/80">
              {officeHours.map((h) => (
                <li key={h.day}>
                  {h.day}: {h.place}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="eyebrow text-paper/60">Explore</h2>
            <ul className="mt-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="tap-link text-paper/85 hover:text-paper">
                    <span className="link-underline">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 h-[17vw] select-none overflow-hidden font-display text-[20vw] font-bold leading-[0.8] tracking-[-0.06em] text-paper/[0.08] md:mt-20"
        >
          Lapides
        </p>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-sm text-paper/60 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Dr. Jomel G. Lapides, MD, DPBO. All rights reserved.</p>
          <p>Professional eye care you can trust</p>
          <a
            href="https://visibleclinic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-paper/20 px-4 text-xs text-paper/70 transition-colors hover:border-paper/50 hover:text-paper"
          >
            Powered by VisibleClinic
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
