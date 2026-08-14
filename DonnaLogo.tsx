import { cn } from "@/lib/utils";

export function DonnaMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex", className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 40 40" width={size} height={size} fill="none" aria-hidden="true">
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="13"
          fill="var(--primary)"
          stroke="var(--ink)"
          strokeWidth="3"
        />
        <path
          d="M14 11h6.5c5.2 0 8.5 3.6 8.5 9s-3.3 9-8.5 9H14V11Z"
          fill="var(--primary-foreground)"
        />
        <circle cx="21" cy="20" r="3.4" fill="var(--ink)" />
      </svg>
    </span>
  );
}

export function DonnaWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <DonnaMark size={30} />
      <span className="font-display text-[1.35rem] font-extrabold tracking-tight leading-none">
        Donna
        <span className="text-primary">.</span>
      </span>
    </span>
  );
}
