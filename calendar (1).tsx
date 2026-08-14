import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Plus, Search, Sparkle } from "lucide-react";
import { PanelCard, PanelHeader } from "@/components/shared/PanelCard";
import { EventRow, typeDot } from "@/components/shared/EventRow";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { SpeechBubble } from "@/components/donna/SpeechBubble";
import { todayEvents, weekEvents } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — Donna" },
      {
        name: "description",
        content:
          "See your day and week at a glance, and let Donna find free time for what actually matters.",
      },
      { property: "og:title", content: "Calendar — Donna" },
      {
        property: "og:description",
        content: "Day and week views with a live time indicator and Donna's free-time finder.",
      },
    ],
  }),
  component: CalendarPage,
});

function CalendarPage() {
  const [view, setView] = useState<"day" | "week">("day");
  const [finding, setFinding] = useState<"idle" | "scanning" | "done">("idle");

  const runFind = () => {
    setFinding("scanning");
    setTimeout(() => setFinding("done"), 1800);
  };

  return (
    <div className="space-y-5">
      <header className="animate-rise flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Calendar</h1>
          <p className="text-sm text-muted-foreground">Monday, 14 August · Week 33</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border-2 border-foreground bg-card p-0.5">
            {(["day", "week"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-bold capitalize transition-colors",
                  view === v ? "bg-foreground text-background" : "text-muted-foreground",
                )}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-3.5 py-2 text-sm font-bold text-primary-foreground ink-shadow-sm transition-transform hover:scale-[1.03]">
            <Plus className="h-4 w-4" /> Add event
          </button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <PanelCard className="lg:col-span-2">
          <PanelHeader
            title={view === "day" ? "Monday" : "This week"}
            hint={view === "day" ? "6 events · 2 free hours" : "13 events across 7 days"}
            icon={<CalendarDays className="h-4 w-4" />}
          />
          {view === "day" ? (
            <div className="space-y-2">
              {todayEvents.map((e, i) => (
                <div key={e.id}>
                  {i === 2 && (
                    <div className="my-2 flex items-center gap-2">
                      <span className="w-12 text-right font-display text-[11px] font-bold text-primary">
                        9:18
                      </span>
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      <span className="h-[2px] flex-1 bg-primary/40" />
                    </div>
                  )}
                  <EventRow event={e} now={i === 1} />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(weekEvents).map(([day, evts]) => (
                <div
                  key={day}
                  className={cn(
                    "rounded-2xl border-2 p-2.5",
                    day === "Mon" ? "border-foreground bg-panel ink-shadow-sm" : "border-border",
                  )}
                >
                  <p className="font-display text-xs font-bold uppercase tracking-wide">{day}</p>
                  <div className="mt-2 space-y-1.5">
                    {evts.map((e) => (
                      <div key={e.id} className="rounded-lg bg-card p-1.5 text-[11px]">
                        <span className="flex items-center gap-1 font-bold">
                          <span className={cn("h-1.5 w-1.5 rounded-full", typeDot[e.type])} />
                          {e.time}
                        </span>
                        <span className="mt-0.5 block leading-tight text-muted-foreground">
                          {e.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </PanelCard>

        <div className="space-y-4">
          <PanelCard ink delay={60}>
            <div className="flex items-start gap-3">
              <DonnaAvatar size={42} mood={finding === "scanning" ? "thinking" : "happy"} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
                  Ask Donna
                </p>
                <p className="mt-1 text-sm font-semibold">"Find me some time to study."</p>

                {finding === "idle" && (
                  <button
                    onClick={runFind}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-sun px-3.5 py-2 text-sm font-bold text-sun-foreground ink-shadow-sm transition-transform hover:scale-[1.03]"
                  >
                    <Search className="h-4 w-4" /> Find time
                  </button>
                )}

                {finding === "scanning" && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      Scanning your week for open blocks…
                    </p>
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-6 animate-pulse rounded-lg bg-muted"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                )}

                {finding === "done" && (
                  <div className="mt-3 space-y-2">
                    <SpeechBubble tail="none" tone="sun" className="block">
                      I found 3 blocks. The Monday one is your best focus window.
                    </SpeechBubble>
                    {[
                      { when: "Today · 15:45 – 17:15", note: "90 min · before the gym" },
                      { when: "Wed · 14:00 – 15:30", note: "90 min · after class" },
                      { when: "Thu · 19:00 – 21:00", note: "2 hrs · your night mode" },
                    ].map((s) => (
                      <button
                        key={s.when}
                        className="flex w-full items-center justify-between rounded-xl border-2 border-border bg-card p-2.5 text-left text-xs lift lift-hover"
                      >
                        <span className="font-bold">{s.when}</span>
                        <span className="text-muted-foreground">{s.note}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </PanelCard>

          <PanelCard delay={100}>
            <PanelHeader
              title="Upcoming"
              hint="Next few days"
              icon={<Sparkle className="h-4 w-4" />}
            />
            <div className="space-y-2">
              {[...(weekEvents["Tue"] ?? []), ...(weekEvents["Wed"] ?? [])]
                .slice(0, 4)
                .map((e) => <EventRow key={e.id} event={e} compact />)}
            </div>
          </PanelCard>
        </div>
      </div>
    </div>
  );
}
