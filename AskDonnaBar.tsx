import { useState } from "react";
import { Mic, Send } from "lucide-react";
import { DonnaAvatar } from "./DonnaAvatar";
import { useDonnaChat } from "./donna-chat";

export function AskDonnaBar() {
  const { openChat, send, toggleListening } = useDonnaChat();
  const [value, setValue] = useState("");

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[4.75rem] z-40 flex justify-center px-4 md:bottom-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return;
          openChat();
          send(value);
          setValue("");
        }}
        className="pointer-events-auto flex w-full max-w-xl items-center gap-2 rounded-full border-2 border-foreground bg-card p-1.5 pl-2.5 ink-shadow"
      >
        <DonnaAvatar size={34} mood="happy" />
        <input
          value={value}
          onFocus={() => openChat()}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask Donna…"
          aria-label="Ask Donna"
          className="min-w-0 flex-1 bg-transparent px-1 text-sm font-medium outline-none placeholder:text-muted-foreground"
        />
        <button
          type="button"
          aria-label="Talk to Donna"
          onClick={() => {
            openChat();
            toggleListening();
          }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground bg-primary text-primary-foreground transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/40" />
          <Mic className="relative h-4.5 w-4.5" />
        </button>
        <button
          type="submit"
          aria-label="Send to Donna"
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground bg-foreground text-background transition-transform hover:scale-105"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
