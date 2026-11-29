"use client";

import { useState, useEffect } from "react";
import { Award, Check, Coins, Download, MapPin, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/app/StatCard";
import { jsPDF } from "jspdf";
import { getUserCertificateStats } from "@/utils/db/actions";
import { cn } from "@/lib/utils";

const tiers = [
  { name: "Bronze", rule: "Your first steps", medal: "from-lime-300 to-lime-500" },
  { name: "Silver", rule: "100+ points · 50+ reports · 30+ pickups", medal: "from-lime-500 to-lime-600" },
  { name: "Gold", rule: "200+ points · 100+ reports · 60+ pickups", medal: "from-lime-600 to-lime-700" },
];

export default function CertificatePage() {
  const [userStats, setUserStats] = useState({
    totalPoints: 0,
    reportedWastes: 0,
    collectedWastes: 0,
    name: "",
  });
  const [certificateType, setCertificateType] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const userId = Number(localStorage.getItem("userId"));
      if (!userId) return;
      const { points, ...rest } = await getUserCertificateStats(userId);
      const stats = { ...rest, totalPoints: points };
      setUserStats(stats);

      // Determine Certificate Type
      if (
        stats.totalPoints > 200 &&
        stats.reportedWastes > 100 &&
        stats.collectedWastes > 60
      ) {
        setCertificateType("Gold");
      } else if (
        stats.totalPoints >= 100 &&
        stats.reportedWastes >= 50 &&
        stats.collectedWastes >= 30
      ) {
        setCertificateType("Silver");
      } else {
        setCertificateType("Bronze");
      }
    };

    fetchData();
  }, []);

  const downloadCertificate = () => {
    const doc = new jsPDF();
    doc.setFontSize(24);
    doc.text("WasteZero Bangladesh", 105, 30, { align: "center" });
    doc.setFontSize(18);
    doc.text(`Certificate of Achievement`, 105, 50, { align: "center" });
    doc.setFontSize(14);
    doc.text(
      `Awarded to ${userStats.name || "Anonymous User"}`,
      105,
      70,
      { align: "center" }
    );
    doc.text(
      `For exceptional efforts in waste management:`,
      105,
      90,
      { align: "center" }
    );
    doc.text(`Total Points: ${userStats.totalPoints}`, 105, 110, {
      align: "center",
    });
    doc.text(`Wastes Reported: ${userStats.reportedWastes}`, 105, 130, {
      align: "center",
    });
    doc.text(`Wastes Collected: ${userStats.collectedWastes}`, 105, 150, {
      align: "center",
    });
    doc.setFontSize(16);
    doc.text(`Certificate Type: ${certificateType}`, 105, 180, {
      align: "center",
    });

    doc.save("WasteZero_Certificate.pdf");
  };

  const tier = tiers.find((t) => t.name === certificateType) ?? tiers[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
      <section className="surface relative overflow-hidden p-8 text-center sm:p-10">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-lime-100/80 to-transparent" />
        <div className="relative mx-auto grid h-28 w-28 place-items-center">
          <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-lime-600" />
          <span className={cn("grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br text-white shadow-lift", tier.medal)}>
            <Award className="h-10 w-10" />
          </span>
        </div>
        <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.18em] text-ink-700">Certificate of Achievement</p>
        <h2 className="relative mt-2 font-display text-3xl font-semibold tracking-tight">
          Congratulations, {userStats.name || "User"}!
        </h2>
        <p className="relative mx-auto mt-3 max-w-lg text-ink-500">
          You have earned the <span className="font-bold text-ink">{certificateType}</span> certificate for your efforts in waste management.
        </p>
        <div className="relative mt-8 grid gap-4 text-left sm:grid-cols-3">
          <StatCard label="Total Points" value={userStats.totalPoints} icon={Coins} tone="amber" />
          <StatCard label="Wastes Reported" value={userStats.reportedWastes} icon={MapPin} tone="emerald" />
          <StatCard label="Wastes Collected" value={userStats.collectedWastes} icon={Truck} tone="sky" />
        </div>
        <Button onClick={downloadCertificate} size="lg" className="relative mt-8">
          <Download />
          Download Your Certificate
        </Button>
      </section>

      <aside className="surface p-6">
        <h2 className="font-display text-lg font-semibold tracking-tight">Certificate levels</h2>
        <p className="text-sm text-ink-500">Keep reporting and collecting to level up.</p>
        <ul className="mt-5 space-y-3">
          {tiers.map((t) => {
            const mine = t.name === certificateType;
            return (
              <li
                key={t.name}
                className={cn("flex items-center gap-3 rounded-2xl p-3", mine ? "bg-lime-50 ring-1 ring-lime-200" : "bg-ink-50/60")}
              >
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-white", t.medal)}>
                  {mine ? <Check className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-ink-500">{t.rule}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}
