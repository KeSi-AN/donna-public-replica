import { useEffect, useRef, useState } from "react";
import { Mic, Send, X } from "lucide-react";
import { DonnaAvatar } from "./DonnaAvatar";
import { useDonnaChat } from "./donna-chat";
import { cn } from "@/lib/utils";

export function ChatPanel() {
  const { open, closeChat, messages, thinking, send, listening, toggleListening } =
    useDonnaChat();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeChat]);

  if (!open) return null;

  const submit = () => {
    send(draft);
    setDraft("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        aria-label="Close chat"
        onClick={closeChat}
        className="absolute inset-0 bg-foreground/35 backdrop-blur-[2px]"
      />
      <div className="relative z-10 flex h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl border-2 border-foreground bg-card ink-shadow animate-rise sm:h-[640px] sm:max-w-xl sm:rounded-3xl">
        {/* header */}
        <div className="flex items-center gap-3 border-b-2 border-foreground bg-panel px-4 py-3">
          <DonnaAvatar size={38} mood={thinking ? "thinking" : "happy"} />
          <div className="flex-1">
            <p className="font-display text-base font-bold leading-tight">Donna</p>
            <p className="text-xs text-muted-foreground">
              {listening ? "Listening…" : thinking ? "Thinking…" : "Here and paying attention"}
            </p>
          </div>
          <button
            onClick={closeChat}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground bg-card transition-colors hover:bg-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "flex animate-bubble gap-2.5",
                m.from === "user" ? "justify-end" : "items-start",
              )}
            >
              {m.from === "donna" && <DonnaAvatar size={30} interactive={false} />}
              <div className={cn("max-w-[78%] space-y-2", m.from === "user" && "text-right")}>
                <div
                  className={cn(
                    "inline-block rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    m.from === "user"
                      ? "rounded-br-md bg-primary text-primary-foreground"
                      : "rounded-bl-md border-2 border-foreground bg-panel text-foreground",
                  )}
                >
                  {m.text}
                </div>
                {m.suggestions && (
                  <div className="flex flex-wrap gap-2">
                    {m.suggestions.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => send(s.label)}
                        className={cn(
                          "rounded-full border-2 border-foreground px-3 py-1.5 text-xs font-semibold lift lift-hover",
                          s.primary
                            ? "bg-sun text-sun-foreground ink-shadow-sm"
                            : "bg-card text-foreground",
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex items-center gap-2.5">
              <DonnaAvatar size={30} mood="thinking" interactive={false} />
              <div className="flex gap-1.5 rounded-2xl rounded-bl-md border-2 border-foreground bg-panel px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60"
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* composer */}
        <div className="border-t-2 border-foreground bg-panel p-3">
          {listening && (
            <div className="mb-2 flex items-center justify-center gap-1 rounded-xl border-2 border-foreground bg-card py-2">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 animate-pulse rounded-full bg-primary"
                  style={{
                    height: `${8 + Math.abs(Math.sin(i * 1.7)) * 22}px`,
                    animationDelay: `${i * 60}ms`,
                  }}
                />
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleListening}
              aria-label="Voice input"
              className={cn(
                "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-foreground transition-colors",
                listening ? "bg-primary text-primary-foreground" : "bg-card hover:bg-accent",
              )}
            >
              {listening && (
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/50" />
              )}
              <Mic className="relative h-4.5 w-4.5" />
            </button>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask Donna anything…"
              className="h-11 flex-1 rounded-full border-2 border-foreground bg-card px-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-foreground text-background transition-transform hover:scale-105"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
