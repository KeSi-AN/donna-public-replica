import { createFileRoute } from "@tanstack/react-router";
import { Greeting } from "@/components/dashboard/Greeting";
import { NextUpCard } from "@/components/dashboard/NextUpCard";
import { TodayTimeline } from "@/components/dashboard/TodayTimeline";
import { TasksCard } from "@/components/dashboard/TasksCard";
import { DonnaInsight } from "@/components/dashboard/DonnaInsight";
import { InboxCard } from "@/components/dashboard/InboxCard";
import { QuickActions } from "@/components/dashboard/QuickActions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Donna — Your personal AI assistant" },
      {
        name: "description",
        content:
          "Donna is a warm, proactive personal assistant that keeps your day, tasks, calendar and inbox in one calm command center.",
      },
      { property: "og:title", content: "Donna — Your personal AI assistant" },
      {
        property: "og:description",
        content:
          "A personal assistant that knows what's happening in your life and helps you manage it.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="space-y-6">
      <Greeting />

      <div className="grid gap-4 lg:grid-cols-3 [&>*]:min-w-0">
        <div className="space-y-4 lg:col-span-2">
          <div className="grid items-start gap-4 sm:grid-cols-2 [&>*]:min-w-0">
            <NextUpCard delay={40} />
            <TasksCard delay={80} />
          </div>
          <DonnaInsight
            delay={120}
            body="You have a pretty packed afternoon, but you've got a 90-minute window between 4:00 and 5:30. Want me to use it for your internship report?"
            detail="Your report needs roughly 90 minutes of focus, you work best before the gym, and nothing else is competing for that slot. I'd block it and mute notifications."
          />
          <QuickActions delay={160} />
        </div>

        <div className="space-y-4">
          <TodayTimeline delay={60} />
          <InboxCard delay={100} />
        </div>
      </div>
    </div>
  );
}
