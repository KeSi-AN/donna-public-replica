import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpeechBubbleProps {
  children: ReactNode;
  className?: string;
  tail?: "left" | "bottom" | "none";
  tone?: "paper" | "sun" | "ink";
}

export function SpeechBubble({
  children,
  className,
  tail = "left",
  tone = "paper",
}: SpeechBubbleProps) {
  const toneClass =
    tone === "sun"
      ? "bg-sun text-sun-foreground"
      : tone === "ink"
        ? "bg-foreground text-background"
        : "bg-card text-card-foreground";

  return (
    <div
      className={cn(
        "relative inline-block rounded-2xl border-2 border-foreground px-3.5 py-2 text-sm font-medium ink-shadow-sm animate-bubble",
        toneClass,
        className,
      )}
    >
      {children}
      {tail === "left" && (
        <>
          <span className="absolute -left-[9px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-foreground bg-inherit" />
        </>
      )}
      {tail === "bottom" && (
        <span className="absolute -bottom-[9px] left-6 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-foreground bg-inherit" />
      )}
    </div>
  );
}

export function Annotation({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-hand inline-flex items-center gap-1.5 text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
