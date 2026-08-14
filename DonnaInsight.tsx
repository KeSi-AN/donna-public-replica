import { useState } from "react";
import { ChevronDown, Sparkle } from "lucide-react";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { useDonnaChat } from "@/components/donna/donna-chat";
import { cn } from "@/lib/utils";

interface DonnaInsightProps {
  headline?: string;
  body: string;
  detail?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  delay?: number;
  className?: string;
}

export function DonnaInsight({
  headline = "Donna noticed",
  body,
  detail,
  primaryLabel = "Plan it",
  secondaryLabel = "Not now",
  delay = 0,
  className,
}: DonnaInsightProps) {
  const [expanded, setExpanded] = useState(false);
  const [resolved, setResolved] = useState<string | null>(null);
  const { openChat } = useDonnaChat();

  return (
    <section
      className={cn(
        "animate-rise relative overflow-hidden rounded-3xl border-2 border-foreground bg-secondary p-5 text-secondary-foreground ink-shadow sm:p-6",
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="halftone pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full opacity-30" />
      <div className="relative flex items-start gap-3">
        <DonnaAvatar size={44} mood="thinking" />
        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-sun">
            <Sparkle className="h-3 w-3" /> {headline}
          </p>
          <p className="mt-2 text-[15px] font-medium leading-relaxed">{body}</p>

          {detail && (
            <>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  expanded ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <p className="overflow-hidden text-sm leading-relaxed text-secondary-foreground/80">
                  {detail}
                </p>
              </div>
              <button
                onClick={() => setExpanded((e) => !e)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-secondary-foreground/80 hover:text-secondary-foreground"
              >
                {expanded ? "Show less" : "How I worked this out"}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-180")}
                />
              </button>
            </>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {resolved ? (
              <p className="text-hand text-sun">{resolved}</p>
            ) : (
              <>
                <button
                  onClick={() => {
                    setResolved("Done — it's on your calendar.");
                    openChat(primaryLabel);
                  }}
                  className="rounded-full border-2 border-foreground bg-sun px-4 py-2 text-sm font-bold text-sun-foreground ink-shadow-sm transition-transform hover:scale-[1.03]"
                >
                  {primaryLabel}
                </button>
                <button
                  onClick={() => setResolved("No problem, I'll ask again later.")}
                  className="rounded-full border-2 border-secondary-foreground/40 px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary-foreground/10"
                >
                  {secondaryLabel}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
