"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Magnetic } from "@/components/motion/magnetic";
import { contact, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useMotionValueEvent(scrollY, "change", (v) => {
    setSolid(v > window.innerHeight * 0.85);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { force: true });
      else target.scrollIntoView();
      history.replaceState(null, "", href);
    }, 320);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid ? "bg-white text-ink shadow-[0_1px_0_hsl(var(--mist))]" : "bg-transparent text-ink"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a href="#hero" className="group flex items-baseline gap-2" aria-label="Dr. Jomel G. Lapides, home">
          <span className="font-display text-xl font-medium tracking-tight md:text-2xl">Lapides</span>
          <span className="eyebrow opacity-70">Eye Care</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group rounded-full px-4 py-2 text-sm"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-optic group-hover:-translate-y-full">
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block translate-y-full italic text-[hsl(var(--hl))] transition-transform duration-500 ease-optic group-hover:translate-y-0"
                >
                  {link.label}
                </span>
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.phoneHref}
            className="hidden font-mono text-xs tracking-wider opacity-80 transition-opacity hover:opacity-100 lg:block"
          >
            {contact.phoneDisplay}
          </a>
          <Magnetic className="hidden md:inline-block">
            <a
              href="#contact"
              data-cursor="Book"
              className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              Book appointment
            </a>
          </Magnetic>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-11 items-center gap-2 rounded-full px-1 text-sm md:hidden"
                aria-label="Open menu"
              >
                <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-2/3 bg-current" />
                </span>
                Menu
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-full flex-col border-none bg-ink p-0 text-paper sm:max-w-md">
              <div className="flex h-16 items-center px-5">
                <SheetTitle className="font-display text-xl font-medium text-paper">Lapides</SheetTitle>
              </div>
              <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 px-5">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={go(link.href)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-baseline gap-4 border-b border-paper/10 py-4 font-display text-4xl"
                  >
                    <span className="font-mono text-xs text-glint">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                ))}
              </nav>
              <div className="space-y-3 p-5">
                <a
                  href="#contact"
                  onClick={go("#contact")}
                  className="flex w-full items-center justify-center rounded-full bg-signal py-4 font-medium text-white"
                >
                  Book an appointment
                </a>
                <a
                  href={contact.phoneHref}
                  className="flex w-full items-center justify-center rounded-full border border-paper/25 py-4 text-paper"
                >
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-signal"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
