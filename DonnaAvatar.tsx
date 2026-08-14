import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Mood = "idle" | "happy" | "thinking" | "alert";

interface DonnaAvatarProps {
  size?: number;
  mood?: Mood;
  className?: string;
  interactive?: boolean;
}

/**
 * Donna's mascot — an original ink-drawn "helper" character:
 * a rounded panel-shaped head, comic outline, expressive eyes and a small aerial.
 */
export function DonnaAvatar({
  size = 48,
  mood = "idle",
  className,
  interactive = true,
}: DonnaAvatarProps) {
  const [poked, setPoked] = useState(false);

  useEffect(() => {
    if (!poked) return;
    const t = setTimeout(() => setPoked(false), 600);
    return () => clearTimeout(t);
  }, [poked]);

  const eyeY = mood === "happy" || poked ? 40 : 42;

  return (
    <span
      onClick={interactive ? () => setPoked(true) : undefined}
      className={cn(
        "inline-flex shrink-0 select-none",
        interactive && "cursor-pointer",
        poked && "animate-pop",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 96 96" width={size} height={size} fill="none">
        <defs>
          <clipPath id="donna-head-clip">
            <rect x="12" y="20" width="72" height="64" rx="26" />
          </clipPath>
        </defs>

        {/* aerial */}
        <path
          d="M48 22V10"
          stroke="var(--ink)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle
          cx="48"
          cy="8"
          r="6"
          fill="var(--primary)"
          stroke="var(--ink)"
          strokeWidth="3.5"
        />

        {/* head */}
        <rect
          x="12"
          y="20"
          width="72"
          height="64"
          rx="26"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="4"
        />

        {/* halftone cheek shading */}
        <g clipPath="url(#donna-head-clip)" opacity="0.5">
          <circle cx="26" cy="62" r="9" fill="var(--blush)" />
          <circle cx="70" cy="62" r="9" fill="var(--blush)" />
        </g>

        {/* visor band */}
        <path
          d="M18 44h60"
          stroke="var(--ink)"
          strokeWidth="0"
        />

        {/* eyes */}
        <g className={mood === "alert" ? undefined : "animate-blink"} style={{ transformOrigin: "48px 42px" }}>
          {mood === "thinking" ? (
            <>
              <path d="M28 42h14" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
              <path d="M54 42h14" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="35" cy={eyeY} r="6.5" fill="var(--ink)" />
              <circle cx="61" cy={eyeY} r="6.5" fill="var(--ink)" />
              <circle cx="37" cy={eyeY - 2.5} r="2" fill="var(--card)" />
              <circle cx="63" cy={eyeY - 2.5} r="2" fill="var(--card)" />
            </>
          )}
        </g>

        {/* mouth */}
        {mood === "alert" ? (
          <circle cx="48" cy="62" r="4.5" stroke="var(--ink)" strokeWidth="3.5" fill="none" />
        ) : (
          <path
            d={poked || mood === "happy" ? "M39 59q9 12 18 0" : "M41 61q7 7 14 0"}
            stroke="var(--ink)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* side ears / speakers */}
        <rect x="4" y="44" width="8" height="16" rx="4" fill="var(--secondary)" stroke="var(--ink)" strokeWidth="3" />
        <rect x="84" y="44" width="8" height="16" rx="4" fill="var(--secondary)" stroke="var(--ink)" strokeWidth="3" />
      </svg>
    </span>
  );
}
