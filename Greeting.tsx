import { DonnaAvatar } from "@/components/donna/DonnaAvatar";
import { SpeechBubble } from "@/components/donna/SpeechBubble";
import { USER } from "@/lib/mock-data";

export function Greeting() {
  return (
    <div className="animate-rise flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Monday · 14 August
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          Good morning, {USER.firstName}.
        </h1>
        <p className="mt-1 text-base text-muted-foreground">
          Here's what we've got going on today.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <DonnaAvatar size={58} mood="happy" className="animate-float" />
        <SpeechBubble tone="sun">I've got your day covered.</SpeechBubble>
      </div>
    </div>
  );
}
