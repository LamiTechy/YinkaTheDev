import { profile } from "@/data/profile";

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {profile.marquee.map((word) => (
        <span key={word} className="flex items-center">
          <span className="whitespace-nowrap px-4 font-display text-[clamp(0.95rem,1.7vw,1.35rem)] font-semibold tracking-[-0.01em] text-void md:px-6">
            {word}
          </span>
          <span
            className="text-[0.7em] text-void/45"
            aria-hidden
          >
            ●
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      className="relative z-10 overflow-hidden border-y border-void/20 bg-accent py-3 md:py-3.5"
      aria-label={profile.marquee.join(", ")}
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
