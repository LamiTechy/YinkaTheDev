import { cn } from "@/lib/cn";

interface WordmarkProps {
  className?: string;
  registered?: boolean;
}

export function Wordmark({ className, registered = true }: WordmarkProps) {
  return (
    <span
      className={cn(
        "font-display font-extrabold tracking-[-0.035em] text-ink",
        className,
      )}
    >
      Yinka
      <span className="font-serif font-normal italic text-accent">The</span>
      Dev
      {registered ? (
        <sup
          className="ml-[0.12em] align-super font-mono font-normal text-ash"
          style={{ fontSize: "0.32em" }}
          aria-hidden
        >
          ®
        </sup>
      ) : null}
    </span>
  );
}
