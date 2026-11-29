"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getAllRewards, getUserByEmail } from "@/utils/db/actions";
import { ArrowRight, Camera, Crown, Medal, Star, TrendingUp, Trophy, Truck, Users } from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/waste";

type Reward = {
  id: number;
  userId: number;
  points: number;
  level: number;
  createdAt: Date;
  userName: string | null;
};

const getTopPlayerBadge = (index: number) => {
  switch (index) {
    case 0:
      return "Champion";
    case 1:
      return "Runner-up";
    case 2:
      return "Rising Star";
    default:
      return "";
  }
};

const podium = [
  { place: 1, ring: "ring-lime-500", medal: "bg-lime-600 text-white", block: "h-36 bg-gradient-to-b from-lime-200/30 to-white/40" },
  { place: 0, ring: "ring-lime-300", medal: "bg-lime-600 text-white", block: "h-48 bg-gradient-to-b from-lime-300/30 to-white/40" },
  { place: 2, ring: "ring-lime-500", medal: "bg-lime-600 text-white", block: "h-28 bg-gradient-to-b from-lime-200/25 to-white/40" },
];

export default function LeaderboardPage() {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{
    id: number;
    email: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    const fetchRewardsAndUser = async () => {
      setLoading(true);
      try {
        const userEmail = localStorage.getItem("userEmail");
        const [fetchedRewards, fetchedUser] = await Promise.all([
          getAllRewards(),
          userEmail ? getUserByEmail(userEmail) : Promise.resolve(null),
        ]);
        setRewards(fetchedRewards);
        if (userEmail) {
          if (fetchedUser) {
            setUser(fetchedUser);
          } else {
            toast.error("User not found. Please log in again.");
          }
        }
      } catch (error) {
        console.error("Error fetching rewards and user:", error);
        toast.error("Failed to load leaderboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchRewardsAndUser();
  }, []);

  const top = rewards.slice(0, 3);
  const rest = rewards.slice(3);
  const myIndex = user ? rewards.findIndex((r) => r.userId === user.id) : -1;
  const me = myIndex >= 0 ? rewards[myIndex] : null;
  const ahead = myIndex > 0 ? rewards[myIndex - 1] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Community"
        icon={Trophy}
        title="Environmental Champions"
        description="Everyone keeping Bangladesh clean, ranked by the points they have earned."
      />

      {loading ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
          <div className="space-y-6">
            <div className="skeleton h-80 rounded-4xl" />
            <div className="skeleton h-72 rounded-3xl" />
          </div>
          <div className="skeleton h-72 rounded-3xl" />
        </div>
      ) : rewards.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No champions yet"
          description="Report or collect waste to earn the first points and top the board."
          action={
            <Button asChild>
              <Link href="/user/report">Report waste</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
          <div className="space-y-6">
            {/* Podium */}
            <section className="relative isolate overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 px-4 pb-0 pt-8 text-ink sm:px-8">
              <div className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />
              <div className="absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-lime-300/20 blur-3xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold">Hall of Fame</h2>
                  <p className="text-sm text-ink-500">Leading the Change</p>
                </div>
                <span className="chip bg-white/70 text-ink-700 ring-1 ring-lime-700/20">
                  <Users className="h-3.5 w-3.5" /> {rewards.length} members
                </span>
              </div>
              <div className="mt-8 grid grid-cols-3 items-end gap-3 sm:gap-6">
                {podium.map(({ place, ring, medal, block }) => {
                  const r = top[place];
                  if (!r) return <div key={place} />;
                  const mine = user?.id === r.userId;
                  return (
                    <div key={place} className="flex flex-col items-center text-center">
                      <div className="relative">
                        {place === 0 && (
                          <Crown className="absolute -top-7 left-1/2 h-6 w-6 -translate-x-1/2 animate-float text-lime-700" />
                        )}
                        <span
                          className={cn(
                            "grid place-items-center rounded-full bg-white/70 font-display font-bold ring-4",
                            ring,
                            place === 0 ? "h-20 w-20 text-2xl" : "h-16 w-16 text-xl"
                          )}
                        >
                          {initials(r.userName)}
                        </span>
                        <span className={cn("absolute -bottom-2 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full text-xs font-bold", medal)}>
                          {place + 1}
                        </span>
                      </div>
                      <p className="mt-5 line-clamp-1 max-w-full text-sm font-semibold sm:text-base">{r.userName}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-ink-500">
                        <Medal className="h-3 w-3" />
                        {getTopPlayerBadge(place)}
                        {mine && <span className="ml-1 rounded-full bg-lime-300 px-1.5 text-[0.625rem] font-bold text-ink">You</span>}
                      </p>
                      <div className={cn("mt-4 flex w-full flex-col items-center justify-start rounded-t-3xl pt-4 ring-1 ring-lime-700/20", block)}>
                        <p className="font-display text-2xl font-semibold tabular-nums">{r.points.toLocaleString()}</p>
                        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-500">points</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Everyone else */}
            {rest.length > 0 && (
              <section className="surface overflow-hidden">
                <div className="grid grid-cols-[3rem_minmax(0,1fr)_auto_auto] items-center gap-4 border-b border-ink-900/[0.06] px-5 py-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400 sm:px-6">
                  <span>Rank</span>
                  <span>Champion</span>
                  <span className="hidden sm:block">Level</span>
                  <span className="text-right">Points</span>
                </div>
                <ul className="divide-y divide-ink-900/[0.05]">
                  {rest.map((reward, i) => {
                    const index = i + 3;
                    const mine = user?.id === reward.userId;
                    return (
                      <li
                        key={reward.id}
                        className={cn(
                          "grid grid-cols-[3rem_minmax(0,1fr)_auto_auto] items-center gap-4 px-5 py-3.5 transition sm:px-6",
                          mine ? "bg-lime-50" : "hover:bg-ink-50/60"
                        )}
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink-50 text-sm font-bold text-ink-600">
                          {index + 1}
                        </span>
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={cn(
                              "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold",
                              mine ? "bg-lime-600 text-white" : "bg-lime-100 text-ink"
                            )}
                          >
                            {initials(reward.userName)}
                          </span>
                          <span className="truncate text-sm font-semibold">{reward.userName}</span>
                          {mine && <span className="chip bg-lime-600 px-2 py-0.5 text-[0.625rem] text-white">You</span>}
                        </span>
                        <span className="chip hidden bg-lime-100 text-ink sm:inline-flex">Level {reward.level}</span>
                        <span className="flex items-center justify-end gap-1.5 text-sm font-bold tabular-nums">
                          <Star className="h-3.5 w-3.5 text-ink-700" />
                          {reward.points.toLocaleString()}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          {/* Your standing (without repeating your name) */}
          <aside className="space-y-6">
            <div className="surface p-6 xl:sticky xl:top-24">
              <h2 className="font-display text-lg font-semibold tracking-tight">Your standing</h2>
              {me ? (
                <>
                  <div className="mt-5 flex items-end gap-3">
                    <span className="font-display text-6xl font-semibold tracking-tight">#{myIndex + 1}</span>
                    <span className="pb-2 text-sm text-ink-500">of {rewards.length}</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-ink-50/70 p-3">
                      <p className="text-xs text-ink-500">Points</p>
                      <p className="font-display text-xl font-semibold tabular-nums">{me.points.toLocaleString()}</p>
                    </div>
                    <div className="rounded-2xl bg-ink-50/70 p-3">
                      <p className="text-xs text-ink-500">Level</p>
                      <p className="font-display text-xl font-semibold">{me.level}</p>
                    </div>
                  </div>
                  {ahead ? (
                    <p className="mt-4 flex items-center gap-2 rounded-2xl bg-lime-50 p-3 text-sm text-ink-700">
                      <TrendingUp className="h-4 w-4 shrink-0 text-ink-700" />
                      {Math.max(1, ahead.points - me.points + 1)} more points to move up a place.
                    </p>
                  ) : (
                    <p className="mt-4 flex items-center gap-2 rounded-2xl bg-lime-50 p-3 text-sm text-ink-700">
                      <Crown className="h-4 w-4 shrink-0 text-ink-700" />
                      You are at the top. Keep it up!
                    </p>
                  )}
                </>
              ) : (
                <p className="mt-3 text-sm text-ink-500">
                  {user ? "Earn your first points to join the leaderboard." : "Log in to see where you rank."}
                </p>
              )}

              <div className="mt-6 space-y-2 border-t border-ink-900/[0.06] pt-5">
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400">Climb faster</p>
                <Link href="/user/report" className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-ink-50">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime-600 text-white">
                    <Camera className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold">Report waste · +10</span>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
                <Link href="/user/collect" className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-ink-50">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime-600 text-white">
                    <Truck className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold">Collect waste · +10–59</span>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
