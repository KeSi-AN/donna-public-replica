import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  Mail,
  Mic,
  NotebookPen,
} from "lucide-react";
import { useDonnaChat } from "@/components/donna/donna-chat";
import { cn } from "@/lib/utils";

const actions = [
  { label: "Talk to Donna", icon: Mic, prompt: "", tone: "bg-primary/10", voice: true },
  { label: "Plan my day", icon: CalendarCheck, prompt: "Plan my day", tone: "bg-sun/40" },
  { label: "Add a task", icon: CheckCircle2, prompt: "Add a task", tone: "bg-mint/45" },
  {
    label: "Remember something",
    icon: NotebookPen,
    prompt: "Remember something for me",
    tone: "bg-blush/40",
  },
  { label: "Set a reminder", icon: Bell, prompt: "Set a reminder", tone: "bg-secondary/12" },
  { label: "Check my inbox", icon: Mail, prompt: "Check my inbox", tone: "bg-foreground/6" },
];

export function QuickActions({ delay = 0 }: { delay?: number }) {
  const { openChat, toggleListening } = useDonnaChat();

  return (
    <section className="animate-rise" style={{ animationDelay: `${delay}ms` }}>
      <h2 className="font-display text-lg font-bold">What can I do for you?</h2>
      <p className="text-xs text-muted-foreground">Tap anything — I'll take it from here.</p>
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {actions.map((a) => (
          <button
            key={a.label}
            onClick={() => {
              openChat(a.prompt || undefined);
              if (a.voice) toggleListening();
            }}
            className="group flex items-center gap-2.5 rounded-2xl border-2 border-foreground bg-card p-3 text-left lift lift-hover ink-shadow-sm"
          >
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-foreground transition-transform group-hover:-rotate-6",
                a.tone,
              )}
            >
              <a.icon className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold leading-tight">{a.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
