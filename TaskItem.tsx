import { Check, Clock3, Flag } from "lucide-react";
import type { Priority, Task } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const priorityStyle: Record<Priority, string> = {
  high: "bg-primary/12 text-primary",
  medium: "bg-sun/50 text-foreground",
  low: "bg-foreground/8 text-muted-foreground",
};

export function TaskItem({
  task,
  onToggle,
}: {
  task: Task;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-2xl border-2 border-border bg-card p-3 lift lift-hover",
        task.done && "border-dashed opacity-60",
      )}
    >
      <button
        aria-label={task.done ? "Mark as not done" : "Mark as done"}
        onClick={() => onToggle(task.id)}
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground transition-all",
          task.done ? "animate-pop bg-mint" : "bg-card hover:bg-accent",
        )}
      >
        {task.done && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
      </button>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm font-semibold leading-snug",
            task.done && "line-through decoration-2",
          )}
        >
          {task.title}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold uppercase tracking-wide",
              priorityStyle[task.priority],
            )}
          >
            <Flag className="h-2.5 w-2.5" /> {task.priority}
          </span>
          {task.due && <span className="font-medium">{task.due}</span>}
          {task.estimate && (
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3 w-3" /> {task.estimate}
            </span>
          )}
          {task.tag && (
            <span className="rounded-full border border-border px-2 py-0.5">{task.tag}</span>
          )}
        </div>
      </div>
    </div>
  );
}
