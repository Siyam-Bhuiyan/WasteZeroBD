"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Coins,
  Gift,
  House,
  Leaf,
  MapPin,
  Recycle,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard, tones, type Tone } from "@/components/app/StatCard";
import { getRecentReports } from "@/utils/db/actions";
import { cn } from "@/lib/utils";
import { timeAgo, wasteTone } from "@/lib/waste";

type Stats = { reports: number; wasteKg: number; points: number; co2Kg: number };
type RecentReport = { id: number; location: string; wasteType: string; amount: string; status: string; createdAt: Date };

const actions: { href: string; icon: React.ElementType; title: string; text: string; tone: Tone }[] = [
  { href: "/user/report", icon: Camera, title: "Report waste", text: "Photo, pin, done. +10 points.", tone: "emerald" },
  { href: "/user/collect", icon: Truck, title: "Collect waste", text: "Pick up reported spots nearby.", tone: "sky" },
  { href: "/user/market", icon: Store, title: "Marketplace", text: "Buy or sell recyclables.", tone: "amber" },
  { href: "/user/residential", icon: House, title: "Home pickup", text: "Book a cleaner for your home.", tone: "lime" },
  { href: "/user/recycling-recommendations", icon: Sparkles, title: "Recycling AI", text: "Get a plan for any item.", tone: "violet" },
  { href: "/user/certificate/questions", icon: BadgeCheck, title: "Get certified", text: "Earn an eco certificate.", tone: "rose" },
];

const number = (n: number) => n.toLocaleString("en-US");

function Pending() {
  return <span className="skeleton inline-block h-8 w-24 align-middle" />;
}

// The clean-up scene: below the text on small screens, along the bottom right on wide ones
function HeroArt() {
  return (
    <div
      className="pointer-events-none -mx-7 -mb-9 mt-6 sm:-mx-10 sm:-mb-12 xl:absolute xl:bottom-0 xl:right-0 xl:m-0 xl:w-[56%] 2xl:w-[60%]"
      aria-hidden="true"
    >
      <Image src="/dash-scene.webp" alt="" width={1532} height={730} unoptimized priority className="h-auto w-full xl:[mask-image:linear-gradient(to_right,transparent,black_7%)]" />
    </div>
  );
}

export default function Home() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<RecentReport[] | null>(null);

  useEffect(() => {
    fetch("/user/api/stats")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("stats"))))
      .then(setStats)
      .catch((error) => {
        console.error("Error fetching impact data:", error);
        setStats({ reports: 0, wasteKg: 0, points: 0, co2Kg: 0 });
      });
    getRecentReports(5)
      .then((rows) => setRecent(rows as RecentReport[]))
      .catch(() => setRecent([]));
  }, []);

  return (
    <div className="space-y-8 pt-2">
      {/* Welcome */}
      <section className="relative isolate overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 px-7 py-9 text-ink sm:px-10 sm:py-12 xl:flex xl:min-h-[30rem] xl:items-center">
        <div className="absolute -right-24 -top-28 -z-10 h-80 w-80 animate-blob rounded-full bg-lime-300/25 blur-3xl" />
        <div className="absolute -bottom-36 left-1/4 -z-10 h-80 w-80 animate-blob rounded-full bg-lime-300/10 blur-3xl [animation-delay:-7s]" />
        {/* Hanging leaves */}
        <div className="pointer-events-none absolute -right-3 -top-3 w-44 origin-top-right animate-sway sm:w-64 xl:w-72 2xl:w-80" aria-hidden="true">
          <Image src="/leaves-hanging.webp" alt="" width={1100} height={878} unoptimized className="h-auto w-full" />
        </div>

        <div className="relative z-10 max-w-[34rem] pt-14 sm:pt-6 xl:max-w-[26rem] xl:pt-0 2xl:max-w-[30rem]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-lime-700 ring-1 ring-lime-700/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
            </span>
            Live across Bangladesh
          </span>
          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-[3.4rem]">
            Small actions, <span className="text-lime-700">cleaner</span> streets.
          </h1>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-600">
            Report waste you spot, help collect it, and earn points you can trade for real rewards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/user/report">
                <Camera /> Report waste
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/user/collect">
                Find pickups <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <HeroArt />
      </section>

      {/* Impact */}
      <section>
        <div className="mb-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Community impact</h2>
          <p className="mt-1 text-sm text-ink-500">Live totals from everyone on WasteZero.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Waste reported" value={stats ? `${number(stats.wasteKg)} kg` : <Pending />} icon={Recycle} tone="emerald" hint="Across all reports" />
          <StatCard label="Reports submitted" value={stats ? number(stats.reports) : <Pending />} icon={MapPin} tone="sky" hint="Spots flagged by the community" />
          <StatCard label="Points earned" value={stats ? number(stats.points) : <Pending />} icon={Coins} tone="amber" hint="Rewards for reporting and collecting" />
          <StatCard label="CO₂ offset" value={stats ? `${number(stats.co2Kg)} kg` : <Pending />} icon={Leaf} tone="lime" hint="Estimate: 0.5 kg per kg of waste" />
        </div>
      </section>

      {/* Shortcuts and points guide */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">Jump back in</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {actions.map(({ href, icon: Icon, title, text, tone }) => (
              <Link
                key={href}
                href={href}
                className="surface group relative p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className={cn("grid h-11 w-11 place-items-center rounded-2xl transition duration-300 group-hover:scale-110", tones[tone])}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-[1.0625rem] font-semibold tracking-tight">{title}</p>
                <p className="mt-1 text-sm text-ink-500">{text}</p>
                <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-ink-300 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>

        <div className="surface flex flex-col p-6">
          <h2 className="font-display text-xl font-semibold tracking-tight">How you earn</h2>
          <p className="mt-1 text-sm text-ink-500">Points land in your balance right away.</p>
          <ul className="mt-5 space-y-3">
            {[
              { icon: Camera, tone: "emerald" as Tone, title: "Report waste", text: "Photo and location, checked by AI", pts: "+10" },
              { icon: Truck, tone: "sky" as Tone, title: "Collect and verify", text: "Pick up a reported spot", pts: "+10–59" },
              { icon: Gift, tone: "amber" as Tone, title: "Redeem rewards", text: "Bags, saplings and bottles", pts: "from 20" },
            ].map(({ icon: Icon, tone, title, text, pts }) => (
              <li key={title} className="flex items-center gap-3 rounded-2xl bg-ink-50/70 p-3">
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", tones[tone])}>
                  <Icon className="h-[1.125rem] w-[1.125rem]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="block truncate text-xs text-ink-500">{text}</span>
                </span>
                <span className="font-display text-sm font-bold text-ink-700">{pts}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-5">
            <Button asChild variant="outline" className="w-full">
              <Link href="/user/rewards">
                Browse rewards <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest reports and AI teaser */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="surface p-6 xl:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight">Latest reports</h2>
              <p className="mt-1 text-sm text-ink-500">Fresh spots waiting for a collector.</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/user/collect">
                View all <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="mt-4 divide-y divide-ink-900/[0.06]">
            {recent === null &&
              [0, 1, 2].map((i) => (
                <li key={i} className="flex items-center gap-4 py-3">
                  <span className="skeleton h-10 w-10" />
                  <span className="flex-1 space-y-2">
                    <span className="skeleton block h-3.5 w-2/3" />
                    <span className="skeleton block h-3 w-1/3" />
                  </span>
                </li>
              ))}
            {recent?.length === 0 && (
              <li className="py-10 text-center text-sm text-ink-400">No reports yet. Be the first to report waste.</li>
            )}
            {recent?.map((report) => (
              <li key={report.id} className="flex items-center gap-4 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime-600 text-white">
                  <MapPin className="h-[1.125rem] w-[1.125rem]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{report.location}</span>
                  <span className="block text-xs text-ink-400">
                    {timeAgo(report.createdAt)} · {report.amount}
                  </span>
                </span>
                <span className={cn("chip hidden capitalize sm:inline-flex", wasteTone(report.wasteType))}>{report.wasteType}</span>
                <span
                  className={cn(
                    "chip capitalize",
                    report.status === "pending" ? "bg-lime-100 text-ink" : "bg-lime-100 text-ink"
                  )}
                >
                  {report.status.replace("_", " ")}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate flex flex-col items-start overflow-hidden rounded-4xl bg-lime-200 p-7 text-ink">
          <span className="chip bg-lime-600 text-white">
            <Sparkles className="h-3.5 w-3.5" /> AI assistant
          </span>
          <h3 className="mt-5 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-tight">
            Not sure if it&apos;s recyclable?
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Snap a photo and get a recycling plan: how to sort it, where to take it, and why it matters.
          </p>
          <Button asChild className="mt-6">
            <Link href="/user/recycling-recommendations">
              Try Recycling AI <ArrowRight />
            </Link>
          </Button>
          <Image src="/recycle-bot.webp" alt="" width={518} height={640} unoptimized className="pointer-events-none -mb-2 mt-auto h-48 w-auto animate-float self-end pt-4 2xl:h-52" />
        </div>
      </section>
    </div>
  );
}
