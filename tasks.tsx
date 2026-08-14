import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { PanelCard, PanelHeader } from "@/components/shared/PanelCard";
import { TaskItem } from "@/components/shared/TaskItem";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { useDonnaChat } from "@/components/donna/donna-chat";
import { tasks as seed } from "@/lib/mock-data";
import type { Task, TaskBucket } from "@/lib/mock-data";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — Donna" },
      {
        name: "description",
        content:
          "Today, upcoming and someday — with priority, duration and Donna spreading the load across your free time.",
      },
      { property: "og:title", content: "Tasks — Donna" },
      {
        property: "og:description",
        content: "A calm task list that Donna helps you actually finish.",
      },
    ],
  }),
  component: TasksPage,
});

const buckets: { key: TaskBucket; title: string; hint: string }[] = [
  { key: "today", title: "Today", hint: "Do these before you sleep" },
  { key: "upcoming", title: "Upcoming", hint: "This week and next" },
  { key: "someday", title: "Someday", hint: "No pressure, just ideas" },
];

function TasksPage() {
  const [items, setItems] = useState<Task[]>(seed);
  const { openChat } = useDonnaChat();

  const toggle = (id: string) =>
    setItems((l) => l.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="space-y-5">
      <header className="animate-rise flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Tasks</h1>
          <p className="text-sm text-muted-foreground">
            {items.filter((t) => !t.done).length} open · {items.filter((t) => t.done).length}{" "}
            done
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-3.5 py-2 text-sm font-bold text-primary-foreground ink-shadow-sm transition-transform hover:scale-[1.03]">
          <Plus className="h-4 w-4" /> Add task
        </button>
      </header>

      <section className="animate-rise flex flex-col gap-3 rounded-3xl border-2 border-foreground bg-panel p-5 ink-shadow sm:flex-row sm:items-center">
        <DonnaAvatar size={44} mood="happy" />
        <p className="flex-1 text-[15px] font-medium leading-relaxed">
          You have 3 high-priority tasks this week. I can help spread them across your free
          time.
        </p>
        <button
          onClick={() => openChat("Spread my tasks across my free time")}
          className="shrink-0 rounded-full border-2 border-foreground bg-sun px-4 py-2 text-sm font-bold text-sun-foreground transition-transform hover:scale-[1.03]"
        >
          Spread them out
        </button>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {buckets.map((b, i) => {
          const list = items.filter((t) => t.bucket === b.key);
          return (
            <PanelCard key={b.key} delay={i * 60}>
              <PanelHeader title={b.title} hint={b.hint} />
              <div className="space-y-2">
                {list.length ? (
                  list.map((t) => <TaskItem key={t.id} task={t} onToggle={toggle} />)
                ) : (
                  <EmptyBucket />
                )}
              </div>
            </PanelCard>
          );
        })}
      </div>
    </div>
  );
}

function EmptyBucket() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-border py-8 text-center">
      <DonnaAvatar size={38} mood="happy" />
      <p className="text-sm font-semibold">Nothing here yet</p>
      <p className="text-xs text-muted-foreground">I'll add things as they come up.</p>
    </div>
  );
}
