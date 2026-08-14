import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface ChatMessage {
  id: string;
  from: "donna" | "user";
  text: string;
  suggestions?: { label: string; primary?: boolean }[];
}

const initialMessages: ChatMessage[] = [
  {
    id: "c1",
    from: "donna",
    text: "Good morning! What would you like me to take care of?",
  },
];

interface DonnaChatValue {
  open: boolean;
  messages: ChatMessage[];
  thinking: boolean;
  listening: boolean;
  openChat: (seed?: string) => void;
  closeChat: () => void;
  send: (text: string) => void;
  toggleListening: () => void;
}

const DonnaChatContext = createContext<DonnaChatValue | null>(null);

function replyFor(input: string): ChatMessage[] {
  const q = input.toLowerCase();
  const id = () => Math.random().toString(36).slice(2);

  if (q.includes("day") || q.includes("schedule") || q.includes("plan")) {
    return [
      {
        id: id(),
        from: "donna",
        text: "You've got class at 10, lunch at 1, and the gym at 5:30. You also have a free 90-minute window between 3:45 and 5:15.",
      },
      {
        id: id(),
        from: "donna",
        text: "Want me to use that time for your internship report?",
        suggestions: [
          { label: "Yes, plan it", primary: true },
          { label: "Maybe later" },
        ],
      },
    ];
  }
  if (q.includes("inbox") || q.includes("mail") || q.includes("email")) {
    return [
      {
        id: id(),
        from: "donna",
        text: "Three things need you: Professor Rao moved the assignment deadline to Friday, your supplier sent revised pricing, and Google flagged a new sign-in (that one was you).",
        suggestions: [{ label: "Draft a reply to Rao", primary: true }, { label: "Later" }],
      },
    ];
  }
  if (q.includes("remember") || q.includes("note")) {
    return [
      {
        id: id(),
        from: "donna",
        text: "Noted — I'll keep that in your Memory page under Preferences. I'll bring it up when it matters.",
      },
    ];
  }
  if (q.includes("task") || q.includes("todo") || q.includes("to do")) {
    return [
      {
        id: id(),
        from: "donna",
        text: "You have 4 things today. The internship report is the heavy one at 90 minutes — everything else is under 40.",
        suggestions: [{ label: "Spread them out for me", primary: true }, { label: "Not now" }],
      },
    ];
  }
  if (q.includes("remind")) {
    return [
      {
        id: id(),
        from: "donna",
        text: "Done. I'll nudge you 15 minutes before — and again if you're still in class.",
      },
    ];
  }
  return [
    {
      id: id(),
      from: "donna",
      text: "On it. I'll line that up with the rest of your day and let you know if anything clashes.",
    },
  ];
}

export function DonnaChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);

  const send = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [
      ...m,
      { id: Math.random().toString(36).slice(2), from: "user", text: trimmed },
    ]);
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, ...replyFor(trimmed)]);
      setThinking(false);
    }, 900);
  }, []);

  const openChat = useCallback(
    (seed?: string) => {
      setOpen(true);
      if (seed) setTimeout(() => send(seed), 250);
    },
    [send],
  );

  const toggleListening = useCallback(() => {
    setListening((l) => {
      if (!l) setTimeout(() => setListening(false), 2600);
      return !l;
    });
  }, []);

  const value = useMemo(
    () => ({
      open,
      messages,
      thinking,
      listening,
      openChat,
      closeChat: () => setOpen(false),
      send,
      toggleListening,
    }),
    [open, messages, thinking, listening, openChat, send, toggleListening],
  );

  return <DonnaChatContext.Provider value={value}>{children}</DonnaChatContext.Provider>;
}

export function useDonnaChat() {
  const ctx = useContext(DonnaChatContext);
  if (!ctx) throw new Error("useDonnaChat must be used inside DonnaChatProvider");
  return ctx;
}
