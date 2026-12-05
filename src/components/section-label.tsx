import { cn } from "@/lib/utils";

export function SectionLabel({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <div className={cn("eyebrow flex items-center gap-4", className)}>
      <span className="text-[hsl(var(--hl))]">({index})</span>
      <span className="h-px w-10 bg-current opacity-30" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
