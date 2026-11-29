import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, House, Leaf, MapPin, Recycle, Smartphone, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { ToolsPhone } from "./ToolsPhone";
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
  text?: string;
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
          "group relative isolate flex h-full min-h-[21rem] flex-col overflow-hidden rounded-4xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-lift",
          t.card
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-md">
            <p className={cn("text-[0.6875rem] font-bold uppercase tracking-[0.18em]", t.eyebrow)}>{eyebrow}</p>
            <h3 className="mt-3 text-[1.4rem] font-semibold leading-tight">{title}</h3>
            {text && <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", t.text)}>{text}</p>}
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
        <div className="mt-5 flex flex-1 flex-col justify-end">{children}</div>
      </Link>
    </div>
  );
}

const reports = [
  { type: "Plastic", image: "/waste-plastic.webp", icon: Recycle, kg: "2.5 kg", place: "Dhanmondi", chip: "bg-lime-300/15 text-lime-200", pos: "left-0 top-8 -rotate-6" },
  { type: "Organic", image: "/waste-organic.webp", icon: Leaf, kg: "4 kg", place: "Mirpur 10", chip: "bg-lime-300/15 text-lime-200", pos: "left-[28%] top-0 rotate-3" },
  { type: "E-waste", image: "/waste-ewaste.webp", icon: Smartphone, kg: "1 kg", place: "Gulshan", chip: "bg-lime-300/15 text-lime-200", pos: "left-[56%] top-10 -rotate-2" },
];

const pins = [
  { left: "22%", top: "60%", color: "bg-lime-600" },
  { left: "52%", top: "30%", color: "bg-lime-600" },
  { left: "80%", top: "52%", color: "bg-lime-600" },
];

export function Features() {
  return (
    <section id="features" className="landing-gutter scroll-mt-24 overflow-x-clip pb-20 lg:pb-28">
      <div className="landing-wrap">
        <SectionHeading
          eyebrow="One app, seven tools"
          title={
            <>
              Seven ways to get to <Accent>zero waste</Accent>.
            </>
          }
        />

        {/* Two cards on each side of the phone */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Report: top left */}
          <Tile
            href="/user/report"
            eyebrow="Report"
            title="Snap it, and AI sorts it"
            tone="ink"
            className="lg:col-start-1 lg:row-start-1"
          >
            <div className="absolute inset-0 -z-10 bg-grid-light mask-radial opacity-60" />
            <div className="relative h-48">
              {reports.map((r) => (
                <div
                  key={r.type}
                  className={cn(
                    "absolute w-[44%] max-w-[13rem] rounded-2xl bg-white/[0.07] p-2.5 ring-1 ring-white/10 backdrop-blur transition duration-500 group-hover:rotate-0",
                    r.pos
                  )}
                >
                  <Image
                    src={r.image}
                    alt={r.type}
                    width={420}
                    height={320}
                    unoptimized
                    className="h-16 w-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)] transition duration-500 group-hover:scale-105"
                  />
                  <span className={cn("chip mt-2 text-[0.6875rem]", r.chip)}>{r.type}</span>
                  <p className="mt-1.5 text-sm font-semibold">{r.kg}</p>
                  <p className="flex items-center gap-1 text-[0.6875rem] text-white/50">
                    <MapPin className="h-3 w-3" /> {r.place}
                  </p>
                </div>
              ))}
            </div>
          </Tile>

          {/* Collect: top right */}
          <Tile
            href="/user/collect"
            eyebrow="Collect"
            title="Pick a task near you"
            className="lg:col-start-3 lg:row-start-1"
            delay={100}
          >
            <div className="relative min-h-[10rem] flex-1 overflow-hidden rounded-3xl bg-[#E9F1E5]">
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

          <ToolsPhone className="md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1" />

          {/* Certificates: bottom left */}
          <Tile
            href="/user/certificate/questions"
            eyebrow="Certificates"
            title="Get recognised for your work"
            className="lg:col-start-1 lg:row-start-2"
          >
            <div className="flex flex-1 items-center justify-center gap-4">
              <Image src="/certificate-medal.webp" alt="" width={360} height={323} unoptimized className="h-36 w-auto shrink-0 animate-float-slow drop-shadow-[0_14px_14px_rgba(15,32,24,0.22)]" />
              <div>
                <p className="text-sm font-bold">Bronze, Silver, Gold</p>
                <p className="text-xs text-ink-500">Printable certificate with your name</p>
              </div>
            </div>
          </Tile>

          {/* Doorstep pickup: bottom right */}
          <Tile
            href="/user/residential"
            eyebrow="Doorstep pickup"
            title="We come to your door"
            tone="emerald"
            className="lg:col-start-3 lg:row-start-2"
            delay={100}
          >
            <div className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-lime-300/20 blur-3xl" />
            <div className="relative h-48 overflow-hidden">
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
              <div className="absolute inset-x-0 bottom-[14px] animate-drive">
                <Image src="/pickup-van.webp" alt="" width={640} height={381} unoptimized className="h-auto w-44" />
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
