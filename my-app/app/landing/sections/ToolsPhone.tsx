import Image from "next/image";
import Link from "next/link";
import { Gift, Sparkles, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { PhoneMockup } from "./PhoneMockup";

// The tools that have no card of their own
const tools = [
  { href: "/user/rewards", label: "Rewards", icon: Gift },
  { href: "/user/recycling-recommendations", label: "Recycling AI", icon: Sparkles },
  { href: "/user/market", label: "Marketplace", icon: Store },
];

const leaves = <Image src="/leaves-corner.webp" alt="" width={900} height={828} unoptimized className="h-auto w-full origin-bottom-left animate-sway" />;

// The middle panel of the feature grid: the phone among leaves, with three shortcuts under it
export function ToolsPhone({ className }: { className?: string }) {
  return (
    <div className={cn("reveal", className)} style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
      <div className="relative isolate flex h-full flex-col items-center justify-between gap-5 overflow-hidden rounded-4xl bg-gradient-to-b from-lime-100 to-lime-200 p-5 pt-7">
        <div aria-hidden="true" className="pointer-events-none absolute -left-3 bottom-0 -z-10 w-[82%]">
          {leaves}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -right-3 bottom-0 -z-10 w-[82%] -scale-x-100">
          {leaves}
        </div>

        <div className="flex w-full flex-1 items-center">
          <div className="mx-auto w-[15.5rem] xl:w-[16.5rem]">
            <PhoneMockup />
          </div>
        </div>

        <ul className="grid w-full max-w-sm grid-cols-3 gap-1 rounded-3xl bg-white/90 p-1.5 shadow-lift backdrop-blur">
          {tools.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 text-center text-xs font-bold text-ink transition hover:bg-lime-50"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-600 text-white transition duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
