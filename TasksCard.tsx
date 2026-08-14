import { useState } from "react";
import { ListChecks, Plus } from "lucide-react";
import { PanelCard, PanelHeader } from "@/components/shared/PanelCard";
import { TaskItem } from "@/components/shared/TaskItem";
import { tasks as seed } from "@/lib/mock-data";
import type { Task } from "@/lib/mock-data";

export function TasksCard({ delay = 0 }: { delay?: number }) {
  const [items, setItems] = useState<Task[]>(seed.filter((t) => t.bucket === "today"));
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  const toggle = (id: string) =>
    setItems((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const done = items.filter((t) => t.done).length;

  return (
    <PanelCard delay={delay}>
      <PanelHeader
        title="Things to do"
        hint={`${done} of ${items.length} done today`}
        icon={<ListChecks className="h-4 w-4" />}
      />
      <div className="space-y-2">
        {items.map((t) => (
          <TaskItem key={t.id} task={t} onToggle={toggle} />
        ))}
      </div>

      {adding ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return setAdding(false);
            setItems((l) => [
              ...l,
              {
                id: Math.random().toString(36).slice(2),
                title: draft.trim(),
                done: false,
                priority: "medium",
                due: "Today",
                bucket: "today",
              },
            ]);
            setDraft("");
            setAdding(false);
          }}
          className="mt-2.5 flex gap-2"
        >
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="What needs doing?"
            className="h-10 flex-1 rounded-xl border-2 border-foreground bg-card px-3 text-sm outline-none"
          />
          <button
            type="submit"
            className="rounded-xl border-2 border-foreground bg-foreground px-3.5 text-sm font-bold text-background"
          >
            Add
          </button>
        </form>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-border py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          <Plus className="h-4 w-4" /> Add task
        </button>
      )}
    </PanelCard>
  );
}
