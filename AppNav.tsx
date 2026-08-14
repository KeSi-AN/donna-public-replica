import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  CalendarDays,
  CheckSquare,
  Home,
  MessageCircle,
  Settings,
  Brain,
} from "lucide-react";
import { DonnaWordmark } from "@/components/donna/DonnaLogo";
import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { useDonnaChat } from "@/components/donna/donna-chat";
import { notifications, USER } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/memory", label: "Memory", icon: Brain },
] as const;

export function TopNav() {
  const { openChat } = useDonnaChat();
  const [bellOpen, setBellOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="shrink-0">
          <DonnaWordmark />
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{
                className: "bg-foreground text-background",
              }}
              inactiveProps={{ className: "text-muted-foreground hover:bg-accent" }}
              className="rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={() => openChat()}
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent"
          >
            Chat
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <button
              aria-label="Notifications"
              onClick={() => setBellOpen((o) => !o)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground bg-card transition-colors hover:bg-accent"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-primary text-[9px] font-bold text-primary-foreground">
                3
              </span>
            </button>
            {bellOpen && (
              <>
                <button
                  className="fixed inset-0 z-10 cursor-default"
                  aria-hidden
                  onClick={() => setBellOpen(false)}
                />
                <div className="absolute right-0 z-20 mt-2 w-[19rem] animate-bubble rounded-2xl border-2 border-foreground bg-card p-2 ink-shadow">
                  <p className="px-2 py-1.5 font-display text-sm font-bold">From Donna</p>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex gap-2.5 rounded-xl p-2 transition-colors hover:bg-accent"
                    >
                      <DonnaAvatar size={26} interactive={false} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-tight">{n.title}</p>
                        <p className="text-xs leading-snug text-muted-foreground">{n.body}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground/80">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            aria-label="Settings"
            className="hidden h-9 w-9 items-center justify-center rounded-full border-2 border-foreground bg-card transition-colors hover:bg-accent sm:flex"
          >
            <Settings className="h-4 w-4" />
          </button>

          <button
            aria-label="Your profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground bg-secondary text-xs font-bold text-secondary-foreground"
          >
            {USER.initials}
          </button>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const { openChat } = useDonnaChat();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-foreground bg-card/95 backdrop-blur md:hidden">
      <div className="flex items-stretch justify-around px-1 py-1.5">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeOptions={{ exact: l.to === "/" }}
            activeProps={{ className: "text-primary" }}
            inactiveProps={{ className: "text-muted-foreground" }}
            className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold"
          >
            <l.icon className="h-5 w-5" />
            {l.label}
          </Link>
        ))}
        <button
          onClick={() => openChat()}
          className={cn(
            "flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold text-muted-foreground",
          )}
        >
          <MessageCircle className="h-5 w-5" />
          Chat
        </button>
      </div>
    </nav>
  );
}
