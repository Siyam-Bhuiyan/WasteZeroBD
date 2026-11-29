import Image from "next/image";
import { Camera, Check, Clock, Coins, MapPin, Recycle, Sparkles, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accent, SectionHeading } from "./ui";

function ReportVisual() {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <span className="chip bg-lime-100 text-ink">
          <Recycle className="h-3.5 w-3.5" /> Plastic
        </span>
        <span className="chip bg-white text-ink-700 ring-1 ring-ink-900/5">≈ 2.5 kg</span>
        <span className="chip bg-lime-100 text-ink">
          <Sparkles className="h-3.5 w-3.5" /> 94% match
        </span>
      </div>
      <p className="mt-3 flex items-center gap-2 rounded-xl bg-white p-2.5 text-xs font-semibold text-ink-600 ring-1 ring-ink-900/5">
        <MapPin className="h-4 w-4 text-ink-700" /> Road 7, Dhanmondi, Dhaka
      </p>
    </div>
  );
}

function StatusVisual() {
  const states = [
    { label: "Pending", icon: Clock, className: "bg-white text-ink-400 ring-1 ring-ink-900/10" },
    { label: "In progress", icon: Truck, className: "bg-lime-600 text-white" },
    { label: "Verified", icon: Check, className: "bg-lime-600 text-white" },
  ];
  return (
    <div className="relative flex items-start justify-between px-1">
      <span className="absolute left-8 right-8 top-4 h-0.5 bg-gradient-to-r from-ink-200 via-lime-300 to-lime-400" />
      {states.map(({ label, icon: Icon, className }) => (
        <div key={label} className="relative flex flex-col items-center gap-2">
          <span className={cn("grid h-8 w-8 place-items-center rounded-full ring-4 ring-ink-50", className)}>
            <Icon className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-[0.6875rem] font-semibold text-ink-600">{label}</span>
        </div>
      ))}
    </div>
  );
}

function PointsVisual() {
  const bars = [38, 62, 30, 76, 52, 96, 68];
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400">This week</p>
        <p className="font-display text-3xl font-semibold tracking-tight">
          +120 <span className="text-base text-ink-400">pts</span>
        </p>
      </div>
      <div className="flex h-14 items-end gap-1.5">
        {bars.map((h, i) => (
          <span key={i} className={cn("w-2.5 rounded-full", i === 5 ? "bg-lime-400" : "bg-ink-200")} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    n: "01",
    icon: Camera,
    title: "Snap and report",
    visual: <ReportVisual />,
    art: { src: "/how-report.webp", alt: "A volunteer photographing a pile of plastic bottles", width: 1061, height: 861 },
  },
  {
    n: "02",
    icon: Truck,
    title: "Someone collects it",
    visual: <StatusVisual />,
    art: { src: "/how-collect.webp", alt: "A collector loading garbage bags onto a cart", width: 1200, height: 801 },
  },
  {
    n: "03",
    icon: Coins,
    title: "Everyone earns",
    visual: <PointsVisual />,
    art: { src: "/how-earn.webp", alt: "A volunteer and a collector celebrating reward coins", width: 1109, height: 1022 },
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="landing-gutter pb-20 pt-24 lg:pb-28">
      <div className="landing-wrap">
        <SectionHeading
          className="xl:max-w-none"
          eyebrow="How it works"
          title={
            <>
              From litter to <Accent>reward</Accent> in three steps.
            </>
          }
        />

        {/* Each step has its own picture standing on its card */}
        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-5">
          {steps.map((step, i) => (
            <li key={step.n} className="reveal flex flex-col gap-3" style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}>
              {/* unoptimized: the pictures are already small, and resizing them again would soften them */}
              <Image {...step.art} unoptimized className="h-[min(34svh,18rem)] w-full object-contain object-bottom" />
              <div className="surface group flex flex-1 flex-col p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime-600 text-white transition duration-500 group-hover:rotate-[-8deg]">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-5xl font-semibold tracking-tight text-ink-100 transition duration-500 group-hover:text-lime-300">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{step.title}</h3>
                <div className="mt-8 flex flex-1 flex-col justify-end">
                  <div className="rounded-2xl bg-ink-50 p-4">{step.visual}</div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
