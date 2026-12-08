import { IrisReveal } from "@/components/motion/iris-reveal";
import { ScrollLitText } from "@/components/motion/scroll-lit-text";
import { SplitReveal } from "@/components/motion/split-reveal";
import { SectionLabel } from "@/components/section-label";

const credentials = [
  "Board-Certified Ophthalmologist (MD, DPBO)",
  "Specialist in Comprehensive Eye Care",
  "Expert in Cataract & Laser Surgery",
  "HMO Network Provider (Maxicare)",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-white py-24 md:py-36">
      <div className="container">
        <SectionLabel index="01" label="About Dr. Lapides" />

        <SplitReveal
          text={"Exceptional, _patient-centered_\neye care."}
          className="mt-10 max-w-5xl font-display text-[clamp(2.3rem,5.4vw,5rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
        />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <IrisReveal
              src="/jomellapides-operating-blue.jpeg"
              alt="Dr. Jomel Lapides operating on a patient"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-sm bg-mist"
            />
            <p className="eyebrow mt-4 flex justify-between text-ink-soft">
              <span>Fig. 01</span>
              <span>In surgery</span>
            </p>
          </div>

          <div className="flex flex-col gap-14 md:col-span-6 md:pt-4 md:col-start-7">
            <p className="text-lg leading-relaxed text-ink-soft md:text-xl">
              Dr. Jomel G. Lapides is a board-certified ophthalmologist dedicated to providing exceptional,
              patient-centered eye care. With extensive expertise in comprehensive ophthalmology, he specializes in
              advanced cataract surgery, precision laser treatments, and general eye health maintenance.
            </p>

            <div>
              <h3 className="eyebrow mb-2 text-ink-soft">Professional Credentials</h3>
              <ol className="border-t border-ink/15">
                {credentials.map((cred, i) => (
                  <li
                    key={cred}
                    className="group relative flex items-baseline gap-6 border-b hover:rounded-md border-ink/15 px-3 py-5 transition-all duration-300 ease-optic hover:z-10 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-transparent hover:bg-ink hover:text-paper hover:shadow-[0_24px_48px_-16px_hsl(var(--ink)/0.55)] motion-reduce:transform-none"
                  >
                    <span className="tabular-nums text-xs text-ink-soft transition-colors group-hover:text-glint">
                      0{i + 1}
                    </span>
                    <span className="font-display text-xl md:text-2xl">{cred}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <ScrollLitText
          text="His commitment to excellence and compassionate care ensures that each patient receives personalized treatment tailored to their unique needs and vision goals."
          className="mt-24 max-w-6xl font-display text-[clamp(1.8rem,4vw,3.6rem)] leading-[1.1] tracking-[-0.02em] md:mt-36"
        />
      </div>
    </section>
  );
}
