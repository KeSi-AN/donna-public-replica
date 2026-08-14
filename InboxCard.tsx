import { ArrowRight, Mail } from "lucide-react";
import { PanelCard, PanelHeader } from "@/components/shared/PanelCard";
import { emails } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function InboxCard({ delay = 0 }: { delay?: number }) {
  return (
    <PanelCard delay={delay}>
      <PanelHeader
        title="Inbox"
        hint="3 things need your attention"
        icon={<Mail className="h-4 w-4" />}
      />
      <div className="space-y-2">
        {emails.map((m) => (
          <button
            key={m.id}
            className="flex w-full gap-3 rounded-2xl border-2 border-border bg-card p-3 text-left lift lift-hover"
          >
            <span
              className={cn(
                "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                m.importance === "high" ? "bg-primary" : "bg-border",
              )}
            />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-sm font-bold">{m.sender}</span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
              </span>
              <span className="mt-0.5 block truncate text-sm font-medium">{m.subject}</span>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                {m.preview}
              </span>
            </span>
          </button>
        ))}
      </div>
      <button className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-2.5 transition-all">
        View inbox <ArrowRight className="h-4 w-4" />
      </button>
    </PanelCard>
  );
}
