"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { SectionLabel } from "@/components/section-label";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Magnetic } from "@/components/motion/magnetic";

const faqData = [
  {
    question: "What services does Dr. Lapides offer?",
    answer:
      "We offer comprehensive eye exams, cataract evaluation and surgery, pterygium removal, diabetic eye screening, glaucoma check-ups, and more. Each service is tailored to your individual needs.",
  },
  {
    question: "Do I need a referral to book an appointment?",
    answer:
      "No referral is needed. Call or email the clinic to book. PERC visits are by appointment only, and the Maxicare clinics are for Maxicare HMO cardholders.",
  },
  {
    question: "How long does an eye consultation take?",
    answer:
      "An eye consultation usually lasts between 20 to 40 minutes, depending on your condition. For first-time patients or those requiring detailed tests, it may take a bit longer.",
  },
  {
    question: "Do you perform surgeries at your clinic?",
    answer:
      "Minor procedures may be done in-clinic. For major surgeries like cataract removal, we coordinate with accredited surgical centers for your safety and convenience.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="relative bg-tint py-24 md:py-36">
      <div className="container grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <SectionLabel index="05" label="FAQs" />
            <SplitReveal
              text={"We have answers,\nfor _your questions._"}
              className="mt-10 font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
            />
            <div className="mt-10">
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-paper transition-colors hover:bg-signal hover:text-white"
                >
                  Book an appointment
                  <span className="h-1.5 w-1.5 rounded-full bg-glint" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <AccordionPrimitive.Root type="single" collapsible className="border-t border-ink md:col-span-7">
          {faqData.map((faq, i) => (
            <AccordionPrimitive.Item key={faq.question} value={`item-${i}`} className="group border-b border-ink/20">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex w-full items-start gap-5 py-7 text-left md:gap-8 md:py-9">
                  <span aria-hidden="true" className="pt-2 tabular-nums text-xs text-ink-soft">0{i + 1}</span>
                  <span className="flex-1 font-display text-2xl leading-snug tracking-[-0.01em] transition-transform duration-500 ease-optic group-hover:translate-x-2 md:text-3xl">
                    {faq.question}
                  </span>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-all duration-500 ease-optic group-hover:border-ink group-data-[state=open]:rotate-45 group-data-[state=open]:border-signal group-data-[state=open]:bg-signal group-data-[state=open]:text-white">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="max-w-xl pb-8 pl-9 text-lg leading-relaxed text-ink-soft md:pl-12">{faq.answer}</p>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}
