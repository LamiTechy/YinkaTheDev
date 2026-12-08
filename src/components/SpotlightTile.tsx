"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SpotlightTileProps {
  children: ReactNode;
  className?: string;
  gradientBorder?: boolean;
}

export function SpotlightTile({
  children,
  className,
  gradientBorder = false,
}: SpotlightTileProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        "spotlight overflow-hidden rounded-[8px]",
        gradientBorder && "gradient-border",
        className,
      )}
    >
      <span className="spotlight-pool" aria-hidden />
      {gradientBorder ? (
        <span className="gradient-border-line" aria-hidden />
      ) : null}
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}
