import { Clock, MapPin } from "lucide-react";
import type { CalendarEvent, EventType } from "@/lib/mock-data";
import { eventTypeLabel } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const typeStyles: Record<EventType, string> = {
  class: "bg-secondary/15 text-secondary",
  meal: "bg-sun/40 text-foreground",
  fitness: "bg-mint/45 text-foreground",
  work: "bg-primary/12 text-primary",
  personal: "bg-blush/40 text-foreground",
  focus: "bg-foreground/8 text-foreground",
};

export const typeDot: Record<EventType, string> = {
  class: "bg-secondary",
  meal: "bg-sun",
  fitness: "bg-mint",
  work: "bg-primary",
  personal: "bg-blush",
  focus: "bg-foreground",
};

export function EventRow({
  event,
  now = false,
  compact = false,
}: {
  event: CalendarEvent;
  now?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative flex gap-3 rounded-2xl border-2 p-3 lift lift-hover",
        now ? "border-foreground bg-panel ink-shadow-sm" : "border-border bg-card",
        compact && "p-2.5",
      )}
    >
      <div className="w-12 shrink-0 text-right">
        <p className="font-display text-sm font-bold leading-tight">{event.time}</p>
        {event.endTime && (
          <p className="text-[11px] text-muted-foreground">{event.endTime}</p>
        )}
      </div>
      <span className={cn("w-1 shrink-0 rounded-full", typeDot[event.type])} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-snug">{event.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 font-bold uppercase tracking-wide",
              typeStyles[event.type],
            )}
          >
            {eventTypeLabel[event.type]}
          </span>
          {event.duration && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {event.duration}
            </span>
          )}
          {event.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {event.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
