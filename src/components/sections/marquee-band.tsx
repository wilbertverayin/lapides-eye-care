import { Marquee } from "@/components/motion/marquee";
import { cn } from "@/lib/utils";

function Aperture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-[0.5em] w-[0.5em] shrink-0", className)} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon
        points="20,9 28.5,13.5 31,22 25.5,29.5 16,30.5 9.5,24 9.5,15"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

type MarqueeBandProps = {
  items: string[];
  label: string;
  tone?: "paper" | "ink" | "signal";
  speed?: number;
  size?: "lg" | "md";
};

export function MarqueeBand({ items, label, tone = "paper", speed = 3, size = "lg" }: MarqueeBandProps) {
  return (
    <div
      className={cn(
        "border-y py-6 md:py-8",
        tone === "paper" && "border-mist bg-tint text-ink",
        tone === "ink" && "border-paper/10 bg-ink text-paper",
        tone === "signal" && "border-signal bg-signal text-white"
      )}
    >
      <Marquee label={label} speed={speed}>
        {items.map((item, i) => (
          <span
            key={item}
            className={cn(
              "flex items-center gap-8 pr-8 font-display tracking-[-0.02em] md:gap-12 md:pr-12",
              size === "lg" ? "text-[clamp(2.4rem,6vw,5.5rem)]" : "text-[clamp(1.6rem,3.2vw,2.8rem)]",
              i % 2 === 1 && "italic"
            )}
          >
            {item}
            <Aperture className={tone === "signal" ? "text-white" : "text-signal"} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
