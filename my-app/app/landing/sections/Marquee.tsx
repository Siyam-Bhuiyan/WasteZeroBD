import { Award, Camera, Coins, House, Recycle, ScanLine, Store, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkle } from "./ui";

const items = [
  { icon: Camera, label: "Report waste" },
  { icon: ScanLine, label: "AI verification" },
  { icon: Truck, label: "Collect & verify" },
  { icon: Coins, label: "Earn points" },
  { icon: Recycle, label: "Recycling AI" },
  { icon: Store, label: "Waste marketplace" },
  { icon: Award, label: "Eco certificates" },
  { icon: House, label: "Doorstep pickup" },
];

function Track({ dark = false, reverse = false }: { dark?: boolean; reverse?: boolean }) {
  return (
    <div
      className={cn("marquee-track flex w-max animate-marquee", reverse && "[animation-direction:reverse]")}
      style={{ animationDuration: "180s" }}
    >
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap pl-8 font-display text-xl font-semibold tracking-tight sm:text-2xl",
                dark ? "text-white/75" : "text-ink"
              )}
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
              {label}
              <Sparkle className={cn("ml-5 h-4 w-4", dark ? "text-lime-300" : "text-ink/70")} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

// Two crossing tapes listing everything WasteZero does
export function Marquee() {
  return (
    <section aria-label="What you can do with WasteZero" className="relative -mt-12 overflow-hidden pb-16 pt-16">
      <div aria-hidden="true" className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.2deg] bg-ink py-3.5">
        <Track dark reverse />
      </div>
      <div className="relative mx-[-5%] -rotate-[1.6deg] bg-lime-300 py-4 shadow-glow">
        <Track />
      </div>
    </section>
  );
}
