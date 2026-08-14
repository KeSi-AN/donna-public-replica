import { CalendarDays } from "lucide-react";
import { PanelCard, PanelHeader } from "@/components/shared/PanelCard";
import { EventRow } from "@/components/shared/EventRow";
import { todayEvents } from "@/lib/mock-data";

export function TodayTimeline({ delay = 0 }: { delay?: number }) {
  return (
    <PanelCard delay={delay}>
      <PanelHeader
        title="Today"
        hint="6 things on the calendar · 2 free hours"
        icon={<CalendarDays className="h-4 w-4" />}
        action={
          <span className="rounded-full border-2 border-foreground bg-panel px-2.5 py-1 text-[11px] font-bold">
            Mon 14
          </span>
        }
      />
      <div className="space-y-2">
        {todayEvents.map((e, i) => (
          <div key={e.id}>
            {i === 2 && <CurrentTimeMarker />}
            <EventRow event={e} now={i === 1} />
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

function CurrentTimeMarker() {
  return (
    <div className="my-2 flex items-center gap-2">
      <span className="w-12 text-right font-display text-[11px] font-bold text-primary">
        9:18
      </span>
      <span className="h-2 w-2 rounded-full bg-primary" />
      <span className="h-[2px] flex-1 bg-primary/40" />
      <span className="text-hand text-primary">now</span>
    </div>
  );
}
