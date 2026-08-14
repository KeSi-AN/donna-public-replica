import { BatteryLow, MapPin } from "lucide-react";
import { PanelCard } from "@/components/shared/PanelCard";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { SpeechBubble } from "@/components/donna/SpeechBubble";

export function NextUpCard({ delay = 0 }: { delay?: number }) {
  return (
    <PanelCard ink delay={delay} className="relative overflow-hidden">
      <span className="halftone pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-60" />
      <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.22em] text-primary">
        Next up
      </p>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="font-display text-4xl font-extrabold leading-none">10:00</p>
        <span className="font-display text-lg font-bold text-muted-foreground">AM</span>
      </div>
      <h3 className="mt-2 font-display text-xl font-bold leading-tight">
        Data Analytics Class
      </h3>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="rounded-full border-2 border-foreground bg-sun px-2.5 py-0.5 text-[11px] font-bold text-sun-foreground">
          In 42 minutes
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" /> Block C · Room 214
        </span>
      </div>

      <div className="mt-4 flex items-end gap-2">
        <DonnaAvatar size={40} mood="alert" />
        <SpeechBubble className="max-w-[16rem]">
          <span className="inline-flex items-center gap-1.5">
            <BatteryLow className="h-3.5 w-3.5 text-primary" />
            Don't forget your charger.
          </span>
        </SpeechBubble>
      </div>
    </PanelCard>
  );
}
