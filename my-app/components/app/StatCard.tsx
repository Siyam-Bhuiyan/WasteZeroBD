import { cn } from "@/lib/utils";

// One icon style everywhere: lime on deep green
const iconStyle = "bg-lime-600 text-white";

export const tones = {
  emerald: iconStyle,
  lime: iconStyle,
  amber: iconStyle,
  sky: iconStyle,
  violet: iconStyle,
  rose: iconStyle,
  ink: iconStyle,
};

export type Tone = keyof typeof tones;

type Props = {
  label: string;
  value: React.ReactNode;
  icon?: React.ElementType;
  tone?: Tone;
  hint?: React.ReactNode;
  className?: string;
};

// The label comes before the value in the page text ("Total Points 10").
export function StatCard({ label, value, icon: Icon, tone = "emerald", hint, className }: Props) {
  return (
    <div className={cn("surface group p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="pt-1 text-[0.8125rem] font-semibold text-ink-500">{label}</p>
        {Icon && (
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-2xl", tones[tone])}>
            <Icon className="h-[1.125rem] w-[1.125rem]" />
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-[2rem] font-semibold leading-none tracking-tight text-ink tabular-nums">
        {value}
      </p>
      {hint && <p className="mt-2 text-xs font-medium text-ink-400">{hint}</p>}
    </div>
  );
}
