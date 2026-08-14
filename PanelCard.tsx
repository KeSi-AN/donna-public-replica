import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PanelCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  ink?: boolean;
}

export function PanelCard({ children, className, delay = 0, ink = false }: PanelCardProps) {
  return (
    <section
      className={cn(
        ink ? "panel-ink" : "panel",
        "animate-rise p-5 sm:p-6",
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

export function PanelHeader({
  title,
  hint,
  action,
  icon,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <header className="mb-4 flex items-start justify-between gap-3">
      <div className="flex items-center gap-2.5">
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-foreground bg-panel">
            {icon}
          </span>
        )}
        <div>
          <h2 className="font-display text-lg font-bold leading-tight">{title}</h2>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
      {action}
    </header>
  );
}
