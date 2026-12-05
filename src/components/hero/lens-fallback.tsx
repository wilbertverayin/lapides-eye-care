import { cn } from "@/lib/utils";

const round = (n: number) => Math.round(n * 100) / 100;

const ticks = Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  const major = i % 10 === 0;
  const r1 = 176;
  const r2 = r1 + (major ? 20 : 9);
  return {
    x1: round(Math.cos(a) * r1),
    y1: round(Math.sin(a) * r1),
    x2: round(Math.cos(a) * r2),
    y2: round(Math.sin(a) * r2),
    major,
  };
});

const blades = 9;
const aperture = Array.from({ length: blades }, (_, i) => {
  const a = (i / blades) * Math.PI * 2 + 0.34;
  return `${(Math.cos(a) * 78).toFixed(2)},${(Math.sin(a) * 78).toFixed(2)}`;
}).join(" ");

const bladeLines = Array.from({ length: blades }, (_, i) => {
  const a = (i / blades) * Math.PI * 2 + 0.34;
  const b = a + 0.9;
  return {
    x1: round(Math.cos(a) * 78),
    y1: round(Math.sin(a) * 78),
    x2: round(Math.cos(b) * 168),
    y2: round(Math.sin(b) * 168),
  };
});

export function LensFallback({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center", className)}>
      <svg viewBox="-260 -260 520 520" className="h-full max-h-[640px] w-full max-w-[640px]">
        <defs>
          <radialGradient id="lens-glow">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="18%" stopColor="#7CB4FF" />
            <stop offset="50%" stopColor="#0B63E5" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0B63E5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lens-glass" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.12" />
          </radialGradient>
        </defs>
        <circle r="168" fill="#1d4e8f" />
        <circle r="120" fill="url(#lens-glow)" />
        <g stroke="#7CB4FF" strokeOpacity="0.35" strokeWidth="1">
          {bladeLines.map((l, i) => (
            <line key={i} {...l} />
          ))}
        </g>
        <polygon points={aperture} fill="none" stroke="#7CB4FF" strokeOpacity="0.9" strokeWidth="1.2" />
        <circle r="170" fill="none" stroke="#b9cbe0" strokeWidth="3" />
        <g stroke="#0A2540" strokeOpacity="0.45">
          {ticks.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.major ? 1.6 : 0.8} />
          ))}
        </g>
        <circle r="226" fill="none" stroke="#0B63E5" strokeOpacity="0.7" strokeWidth="0.8" />
        <g transform="translate(46 -30)">
          <circle r="104" fill="url(#lens-glass)" stroke="#c8d6e8" strokeWidth="2" />
          <path d="M -70 -48 A 86 86 0 0 1 -20 -86" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
