import { cn } from "@/lib/utils";

// Brand mark: a recycling loop around a leaf.
export function LogoMark({
  className,
  tone = "lime",
}: {
  className?: string;
  tone?: "lime" | "ink";
}) {
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-xl",
        tone === "lime" ? "bg-lime-600 text-white" : "bg-lime-600 text-white",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[58%] w-[58%]"
        aria-hidden="true"
      >
        <path d="M20 12a8 8 0 1 1-3.2-6.4" />
        <path d="M17.4 2.6v3.5h-3.5" />
        <path d="M8.6 15.4c0-3.9 2.4-6.4 6.8-6.8 0 4.4-2.9 6.8-6.8 6.8Z" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

export function Wordmark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className={cn("font-display text-[1.0625rem] font-bold tracking-tight", light ? "text-white" : "text-ink")}>
        Waste<span className={light ? "text-lime-300" : "text-lime-600"}>Zero</span>
      </span>
      <span
        className={cn(
          "mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.22em]",
          light ? "text-white/55" : "text-ink-400"
        )}
      >
        Bangladesh
      </span>
    </span>
  );
}
