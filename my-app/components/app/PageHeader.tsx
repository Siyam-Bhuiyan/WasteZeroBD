import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  icon?: React.ElementType;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

export function PageHeader({ eyebrow, icon: Icon, title, description, actions, className }: Props) {
  return (
    <div className={cn("flex flex-col gap-5 pb-7 pt-2 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="eyebrow">
            {Icon && <Icon className="h-3.5 w-3.5 text-ink-700" />}
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.05]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-xl text-pretty text-[0.9375rem] leading-relaxed text-ink-500">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
