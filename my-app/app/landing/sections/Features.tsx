import Link from "next/link";
import { ArrowUpRight, Award, House, Leaf, MapPin, Recycle, Smartphone, Sparkles, Tag, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { wasteTone } from "@/lib/waste";
import { Accent, SectionHeading } from "./ui";

type Tone = "white" | "ink" | "lime" | "emerald";

const toneStyles: Record<Tone, { card: string; eyebrow: string; text: string; arrow: string }> = {
  white: {
    card: "bg-white text-ink ring-1 ring-ink-900/[0.06] shadow-soft",
    eyebrow: "text-ink-700",
    text: "text-ink-500",
    arrow: "bg-ink-50 text-ink",
  },
  ink: { card: "bg-ink text-white", eyebrow: "text-lime-300", text: "text-white/60", arrow: "bg-white/10 text-white" },
  lime: { card: "bg-lime-200 text-ink", eyebrow: "text-ink/60", text: "text-ink/70", arrow: "bg-lime-600 text-white" },
  emerald: {
    card: "bg-ink text-white",
    eyebrow: "text-lime-300",
    text: "text-white/65",
    arrow: "bg-white/10 text-white",
  },
};

function Tile({
  href,
  eyebrow,
  title,
  text,
  tone = "white",
  className,
  delay = 0,
  children,
}: {
  href: string;
  eyebrow: string;
  title: string;
  text: string;
  tone?: Tone;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const t = toneStyles[tone];
  return (
    <div className={cn("reveal", className)} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      <Link
        href={href}
        className={cn(
          "group relative isolate flex h-full min-h-[21rem] flex-col overflow-hidden rounded-4xl p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8",
          t.card
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-md">
            <p className={cn("text-[11px] font-bold uppercase tracking-[0.18em]", t.eyebrow)}>{eyebrow}</p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight sm:text-[1.7rem]">{title}</h3>
            <p className={cn("mt-2 text-[15px] leading-relaxed", t.text)}>{text}</p>
          </div>
          <span
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-full transition duration-300 group-hover:rotate-45",
              t.arrow
            )}
          >
            <ArrowUpRight className="h-[18px] w-[18px]" />
          </span>
        </div>
        <div className="mt-8 flex flex-1 flex-col justify-end">{children}</div>
      </Link>
    </div>
  );
}

const reports = [
  { type: "Plastic", icon: Recycle, kg: "2.5 kg", place: "Dhanmondi", chip: "bg-lime-300/15 text-lime-200", pos: "left-0 top-8 -rotate-6" },
  { type: "Organic", icon: Leaf, kg: "4 kg", place: "Mirpur 10", chip: "bg-lime-300/15 text-lime-200", pos: "left-[28%] top-0 rotate-3" },
  { type: "E-waste", icon: Smartphone, kg: "1 kg", place: "Gulshan", chip: "bg-lime-300/15 text-lime-200", pos: "left-[56%] top-10 -rotate-2" },
];

const pins = [
  { left: "22%", top: "60%", color: "bg-lime-600" },
  { left: "52%", top: "30%", color: "bg-lime-600" },
  { left: "80%", top: "52%", color: "bg-lime-600" },
];

const materials = [
  ["plastic", "Plastic"],
  ["metal", "Metal"],
  ["paper", "Paper"],
  ["electronic", "E-waste"],
  ["organic", "Organic"],
  ["glass", "Glass"],
];

const leaders = [
  { name: "Tanvir", points: "1,240", width: "100%" },
  { name: "Afrin", points: "980", width: "79%" },
  { name: "You", points: "760", width: "61%", me: true },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="One app, seven tools"
          title={
            <>
              Seven ways to get to <Accent>zero waste</Accent>.
            </>
          }
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* 1. Report */}
          <Tile
            href="/user/report"
            eyebrow="Report"
            title="Snap it, and AI sorts it"
            text="AI reads the type and weight from your photo."
            tone="ink"
            className="lg:col-span-7"
          >
            <div className="absolute inset-0 -z-10 bg-grid-light mask-radial opacity-60" />
            <div className="relative h-52">
              {reports.map((r) => (
                <div
                  key={r.type}
                  className={cn(
                    "absolute w-[44%] max-w-[13rem] rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10 backdrop-blur transition duration-500 group-hover:rotate-0",
                    r.pos
                  )}
                >
                  <div className="grid h-14 place-items-center rounded-xl bg-gradient-to-br from-ink-700/60 to-ink-950">
                    <r.icon className="h-6 w-6 text-white/60" strokeWidth={1.6} />
                  </div>
                  <span className={cn("chip mt-3 text-[11px]", r.chip)}>{r.type}</span>
                  <p className="mt-2 text-sm font-semibold">{r.kg}</p>
                  <p className="flex items-center gap-1 text-[11px] text-white/50">
                    <MapPin className="h-3 w-3" /> {r.place}
                  </p>
                </div>
              ))}
            </div>
          </Tile>

          {/* 2. Collect */}
          <Tile
            href="/user/collect"
            eyebrow="Collect"
            title="Pick a task near you"
            text="Clear an open report and verify it."
            className="lg:col-span-5"
            delay={100}
          >
            <div className="relative h-44 overflow-hidden rounded-3xl bg-[#E9F1E5]">
              <div className="absolute inset-0 bg-dots opacity-60" />
              <svg viewBox="0 0 300 170" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                <path d="M-10 128C60 108 92 44 160 54s96 66 150-24" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
                <path d="M46-10c16 66 70 96 62 190" stroke="#fff" strokeWidth="8" />
                <path d="M-10 128C60 108 92 44 160 54s96 66 150-24" stroke="#33443A" strokeWidth="2.5" strokeDasharray="6 7" />
              </svg>
              {pins.map((p) => (
                <span key={p.left} className="absolute" style={{ left: p.left, top: p.top }}>
                  <span className={cn("absolute -left-3 -top-3 h-6 w-6 animate-pulse-ring rounded-full", p.color)} />
                  <span className={cn("relative -ml-2 -mt-2 block h-4 w-4 rounded-full shadow ring-[3px] ring-white", p.color)} />
                </span>
              ))}
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-soft">
                <Truck className="h-3.5 w-3.5 text-ink-700" /> 3 tasks nearby
              </span>
            </div>
          </Tile>

          {/* 3. Rewards */}
          <Tile
            href="/user/rewards"
            eyebrow="Rewards"
            title="Points that pay off"
            text="Spend them on rewards."
            tone="lime"
            className="lg:col-span-4"
          >
            <div className="space-y-2">
              {leaders.map((l, i) => (
                <div
                  key={l.name}
                  className={cn("flex items-center gap-3 rounded-2xl px-3 py-2.5", l.me ? "bg-ink text-white" : "bg-white/55")}
                >
                  <span className="w-4 text-xs font-bold opacity-60">{i + 1}</span>
                  <span className="w-12 text-sm font-semibold">{l.name}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                    <span className={cn("block h-full rounded-full", l.me ? "bg-lime-300" : "bg-ink/70")} style={{ width: l.width }} />
                  </span>
                  <span className="w-12 text-right text-sm font-bold tabular-nums">{l.points}</span>
                </div>
              ))}
            </div>
          </Tile>

          {/* 4. Recycling AI */}
          <Tile
            href="/user/recycling-recommendations"
            eyebrow="Recycling AI"
            title="Ask how to recycle anything"
            text="A photo gets you a recycling plan."
            className="lg:col-span-4"
            delay={100}
          >
            <div className="space-y-2.5 text-[13px] leading-snug">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-white">
                Old phone battery?
              </p>
              <div className="flex items-end gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime-600 text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-ink-50 px-3.5 py-2 text-ink-700">
                  Take it to an e-waste point.
                </p>
              </div>
            </div>
          </Tile>

          {/* 5. Marketplace */}
          <Tile
            href="/user/market"
            eyebrow="Marketplace"
            title="Sell what others can use"
            text="Buy or sell sorted recyclables."
            className="lg:col-span-4"
            delay={200}
          >
            <div className="flex flex-wrap gap-2">
              {materials.map(([type, label], i) => (
                <span
                  key={type}
                  className={cn(
                    "chip px-3 py-1.5 text-[13px] transition duration-500 group-hover:-translate-y-0.5",
                    wasteTone(type)
                  )}
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <Tag className="h-3.5 w-3.5" /> {label}
                </span>
              ))}
            </div>
          </Tile>

          {/* 6. Certificates */}
          <Tile
            href="/user/certificate/questions"
            eyebrow="Certificates"
            title="Get recognised for your work"
            text="Five questions and a quick review."
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-5">
              <div className="flex -space-x-4">
                {["bg-lime-200 text-lime-700", "bg-lime-600 text-white", "bg-lime-400 text-white"].map((g, i) => (
                  <span
                    key={g}
                    className={cn(
                      "grid h-16 w-16 place-items-center rounded-full shadow-soft ring-4 ring-white transition duration-500",
                      g,
                      i === 2 && "group-hover:-translate-y-2"
                    )}
                  >
                    <Award className="h-7 w-7" />
                  </span>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold">Bronze, Silver, Gold</p>
                <p className="text-xs text-ink-500">Printable certificate with your name</p>
              </div>
            </div>
          </Tile>

          {/* 7. Doorstep pickup */}
          <Tile
            href="/user/residential"
            eyebrow="Doorstep pickup"
            title="We come to your door"
            text="Book a home pickup in a minute."
            tone="emerald"
            className="lg:col-span-7"
            delay={100}
          >
            <div className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-lime-300/20 blur-3xl" />
            <div className="relative h-36 overflow-hidden">
              <div className="flex flex-wrap gap-2">
                {["Dhanmondi", "Mohammadpur", "Tk 500 per pickup"].map((c) => (
                  <span key={c} className="chip bg-white/10 text-white ring-1 ring-white/15">
                    {c}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-[22px] right-6 flex items-end gap-3 text-white/25">
                <House className="h-9 w-9" strokeWidth={1.5} />
                <House className="h-12 w-12" strokeWidth={1.5} />
              </div>
              <div className="absolute inset-x-0 bottom-3 h-[3px] rounded-full bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.35)_0_18px,transparent_18px_32px)]" />
              <div className="absolute inset-x-0 bottom-4 animate-drive">
                <Truck className="h-12 w-12 text-lime-300" strokeWidth={1.6} />
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
