import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { SpeechBubble } from "@/components/donna/SpeechBubble";
import { memories as seed } from "@/lib/mock-data";
import type { Memory, MemoryCategory } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/memory")({
  head: () => ({
    meta: [
      { title: "Memory — Donna" },
      {
        name: "description",
        content:
          "The context Donna keeps about you: preferences, people, projects, routines and dates that make her help feel personal.",
      },
      { property: "og:title", content: "Memory — Donna" },
      {
        property: "og:description",
        content: "Everything Donna remembers about you, editable and always yours.",
      },
    ],
  }),
  component: MemoryPage,
});

const categories: MemoryCategory[] = [
  "Personal",
  "Preferences",
  "People",
  "Projects",
  "Important dates",
  "Routines",
];

const categoryTone: Record<MemoryCategory, string> = {
  Personal: "bg-blush/40",
  Preferences: "bg-sun/45",
  People: "bg-secondary/15",
  Projects: "bg-primary/12",
  "Important dates": "bg-mint/45",
  Routines: "bg-foreground/8",
};

function MemoryPage() {
  const [items, setItems] = useState<Memory[]>(seed);
  const [filter, setFilter] = useState<MemoryCategory | "All">("All");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [adding, setAdding] = useState(false);

  const shown = filter === "All" ? items : items.filter((m) => m.category === filter);

  return (
    <div className="space-y-5">
      <header className="animate-rise flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Memory</h1>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            The little things I hold on to so I can be useful without you repeating yourself.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DonnaAvatar size={46} mood="happy" className="animate-float" />
          <SpeechBubble>{items.length} things remembered</SpeechBubble>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c as MemoryCategory | "All")}
            className={cn(
              "rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-colors",
              filter === c
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
        <button
          onClick={() => setAdding((a) => !a)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground ink-shadow-sm"
        >
          <Plus className="h-3.5 w-3.5" /> Add memory
        </button>
      </div>

      {adding && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return setAdding(false);
            setItems((l) => [
              {
                id: Math.random().toString(36).slice(2),
                text: draft.trim(),
                category: filter === "All" ? "Personal" : filter,
                learned: "Just now",
              },
              ...l,
            ]);
            setDraft("");
            setAdding(false);
          }}
          className="animate-rise flex gap-2 rounded-2xl border-2 border-foreground bg-card p-3 ink-shadow-sm"
        >
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="What should I remember?"
            className="h-10 flex-1 rounded-xl border-2 border-border bg-background px-3 text-sm outline-none focus:border-foreground"
          />
          <button
            type="submit"
            className="rounded-xl border-2 border-foreground bg-foreground px-4 text-sm font-bold text-background"
          >
            Remember
          </button>
        </form>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m, i) => (
          <article
            key={m.id}
            className="group animate-rise relative overflow-hidden rounded-2xl border-2 border-foreground bg-card p-4 ink-shadow-sm lift lift-hover"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span
              className={cn(
                "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide",
                categoryTone[m.category],
              )}
            >
              {m.category}
            </span>
            {editing === m.id ? (
              <input
                autoFocus
                defaultValue={m.text}
                onBlur={(e) => {
                  const v = e.target.value.trim();
                  if (v) setItems((l) => l.map((x) => (x.id === m.id ? { ...x, text: v } : x)));
                  setEditing(null);
                }}
                className="mt-2.5 w-full rounded-lg border-2 border-foreground bg-background px-2 py-1 text-sm outline-none"
              />
            ) : (
              <p className="mt-2.5 text-[15px] font-medium leading-snug">{m.text}</p>
            )}
            <p className="mt-2 text-[11px] text-muted-foreground">{m.learned}</p>

            <div className="mt-3 flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
              <button
                onClick={() => setEditing(m.id)}
                aria-label="Edit memory"
                className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-border hover:border-foreground"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setItems((l) => l.filter((x) => x.id !== m.id))}
                aria-label="Forget memory"
                className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-border text-primary hover:border-primary"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}

        {!shown.length && (
          <div className="col-span-full flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-border py-14 text-center">
            <DonnaAvatar size={46} mood="thinking" />
            <p className="text-sm font-semibold">Nothing in here yet</p>
            <p className="text-xs text-muted-foreground">
              Tell me something and I'll hold on to it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
