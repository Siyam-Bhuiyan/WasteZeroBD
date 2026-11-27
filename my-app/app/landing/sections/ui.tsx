import { cn } from "@/lib/utils";

// Italic serif word inside a headline
export function Accent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-serif text-[1.06em] font-normal italic tracking-normal text-lime-700", className)}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  className?: string;
}) {
  return (
    <div className={cn("reveal mx-auto max-w-3xl text-center", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
        {title}
      </h2>
      {text && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-500 text-pretty">{text}</p>}
    </div>
  );
}

// Four-point star used between marquee items
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}
