import { cn } from "@/lib/cn";

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none select-none", className)} aria-hidden>
      <div className="relative aspect-[9/18.5] w-full rounded-[26px] border border-white/12 bg-surface-2 p-[5px] shadow-[0_44px_90px_-32px_rgba(0,0,0,0.95)] animate-float-phone">
        <div className="absolute left-1/2 top-[9px] z-10 h-[14px] w-[54px] -translate-x-1/2 rounded-full bg-void" />
        <div className="relative h-full w-full overflow-hidden rounded-[21px] bg-void">
          <div className="flex items-center justify-between px-3.5 pt-2.5 font-mono text-[8px] text-ash">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="block h-[5px] w-[9px] rounded-[1px] bg-ash/70" />
              <span className="block h-[5px] w-[13px] rounded-[1px] border border-ash/60">
                <span className="block h-full w-2/3 bg-ash/70" />
              </span>
            </span>
          </div>

          <div className="mt-4 space-y-2 px-3.5">
            <div className="h-[7px] w-16 rounded-[1px] bg-white/30" />
            <div className="h-[5px] w-24 rounded-[1px] bg-white/12" />

            <div className="mt-3 rounded-[7px] border border-accent/40 bg-accent/10 p-2.5">
              <div className="flex items-center justify-between">
                <span className="h-[6px] w-12 rounded-[1px] bg-accent/85" />
                <span className="h-3.5 w-3.5 rounded-full bg-accent/70 animate-pulse" />
              </div>
              <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-2/3 rounded-full bg-accent" />
              </div>
            </div>

            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2 rounded-[6px] border border-white/8 bg-white/[0.04] p-2"
              >
                <span className="h-6 w-6 shrink-0 rounded-[4px] bg-white/10" />
                <span className="flex-1 space-y-1">
                  <span
                    className="block h-[5px] rounded-[1px] bg-white/25"
                    style={{ width: `${70 - row * 14}%` }}
                  />
                  <span
                    className="block h-[4px] rounded-[1px] bg-white/10"
                    style={{ width: `${45 - row * 8}%` }}
                  />
                </span>
              </div>
            ))}

            <div className="flex items-center gap-1 pt-1 font-mono text-[8px] text-ash">
              <span>search</span>
              <span className="inline-block h-[9px] w-[5px] bg-accent animate-caret" />
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-2 flex justify-center">
            <span className="h-[3px] w-24 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrowserMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none select-none", className)}
      aria-hidden
    >
      <div className="overflow-hidden rounded-[9px] border border-white/12 bg-surface-1 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] animate-float-browser">
        <div className="flex items-center gap-1.5 border-b border-white/8 bg-surface-2 px-2.5 py-2">
          <span className="h-[6px] w-[6px] rounded-full bg-white/25" />
          <span className="h-[6px] w-[6px] rounded-full bg-white/15" />
          <span className="h-[6px] w-[6px] rounded-full bg-white/15" />
          <span className="ml-1.5 flex h-[17px] flex-1 items-center overflow-hidden rounded-[3px] bg-void/85 px-2 font-mono text-[7px] text-ash">
            yinkathedev.dev/work
          </span>
        </div>

        <div className="relative h-[118px] overflow-hidden bg-gradient-to-br from-surface-2 via-void to-void p-3 lg:h-[148px]">
          <div className="h-[7px] w-24 rounded-[1px] bg-white/30" />
          <div className="mt-2 h-[5px] w-32 rounded-[1px] bg-white/12" />
          <div className="mt-3.5 flex gap-2">
            <span className="h-[26px] w-[58px] rounded-[3px] bg-accent" />
            <span className="h-[26px] w-[58px] rounded-[3px] border border-white/18" />
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-1.5">
            <span className="h-8 rounded-[3px] border border-white/8 bg-white/[0.05]" />
            <span className="h-8 rounded-[3px] border border-white/8 bg-white/[0.05]" />
            <span className="h-8 rounded-[3px] border border-white/8 bg-white/[0.05]" />
          </div>
          <span className="absolute bottom-3 right-3 block h-9 w-9 rounded-[4px] border border-accent/40 bg-accent/15" />
        </div>
      </div>
    </div>
  );
}
