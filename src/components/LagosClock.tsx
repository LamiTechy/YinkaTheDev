"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface LagosClockProps {
  className?: string;
  withZone?: boolean;
}

export function LagosClock({ className, withZone = true }: LagosClockProps) {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => setTime(formatter.format(new Date()));
    tick();

    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "font-mono tabular-nums text-ash",
        className,
      )}
      title="Lagos time (WAT)"
    >
      <span aria-hidden>{time}</span>
      {withZone ? <span className="ml-1.5 text-ash/60">WAT</span> : null}
      <span className="sr-only">Current time in Lagos, Nigeria</span>
    </span>
  );
}
