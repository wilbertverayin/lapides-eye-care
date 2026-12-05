"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone } from "lucide-react";
import { contact } from "@/lib/site";

export function MobileBookingBar() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const contactEl = document.getElementById("contact");
    const nearContact = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
    setShow(v > window.innerHeight * 0.6 && !nearContact);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ type: "spring", stiffness: 300, damping: 32 }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink p-1.5 shadow-[0_12px_40px_-12px_rgba(10,37,64,0.5)] md:hidden"
        >
          <a
            href={contact.phoneHref}
            className="flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm text-paper"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call<span className="sr-only"> {contact.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="flex flex-[1.6] items-center justify-center rounded-full bg-signal py-3 text-sm font-medium text-white"
          >
            Book an appointment
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
