"use client";

import { useEffect, useRef, useState } from "react";
import { Coins, Leaf } from "lucide-react";

type Stats = {
  reports: number;
  collected: number;
  wasteKg: number;
  points: number;
  members: number;
  co2Kg: number;
};

const items: { key: keyof Stats; label: string; decimals?: number }[] = [
  { key: "wasteKg", label: "kg of waste reported", decimals: 1 },
  { key: "reports", label: "reports submitted" },
  { key: "collected", label: "cleanups verified" },
  { key: "members", label: "members joined" },
];

const format = (n: number, decimals = 0) => n.toLocaleString("en-US", { maximumFractionDigits: decimals });

// Counts from 0 up to the value once `run` turns true
function CountUp({ value, run, decimals = 0 }: { value: number; run: boolean; decimals?: number }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setShown(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, value]);

  return <>{format(shown, decimals)}</>;
}

export function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetch("/user/api/stats")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setStats)
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const run = visible && !!stats;

  return (
    <div ref={ref}>
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-soft ring-1 ring-ink/10 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.key} className="flex flex-col-reverse bg-white/70 p-6 backdrop-blur sm:p-8">
            <dt className="mt-2 text-sm font-semibold text-ink/65">{item.label}</dt>
            <dd className="font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl">
              {failed ? "–" : <CountUp value={Number(stats?.[item.key]) || 0} run={run} decimals={item.decimals} />}
            </dd>
          </div>
        ))}
      </dl>
      {!failed && (
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-ink/70">
          <span className="flex items-center gap-2">
            <Leaf className="h-4 w-4" />≈ <CountUp value={stats?.co2Kg ?? 0} run={run} decimals={1} /> kg of CO₂ kept out of the air
          </span>
          <span className="flex items-center gap-2">
            <Coins className="h-4 w-4" />
            <CountUp value={stats?.points ?? 0} run={run} /> points earned by the community
          </span>
        </p>
      )}
    </div>
  );
}
