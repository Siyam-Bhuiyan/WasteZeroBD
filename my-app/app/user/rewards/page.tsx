"use client";
import { useState, useEffect } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Coins,
  Gift,
  GlassWater,
  Lock,
  MapPin,
  ShoppingBag,
  Sprout,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import {
  getUserByEmail,
  getRewardTransactions,
  getAvailableRewards,
  redeemReward,
  getUserBalance,
} from "@/utils/db/actions";
import { toast } from "react-hot-toast";
import { cn } from "@/lib/utils";

type Transaction = {
  id: number;
  type: "earned_report" | "earned_collect" | "redeemed";
  amount: number;
  description: string;
  date: string;
};

type Reward = {
  id: number;
  name: string;
  cost: number;
  description: string | null;
  collectionInfo: string;
};

const rewardLook = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("bag")) return { icon: ShoppingBag, className: "bg-lime-600 text-white" };
  if (n.includes("sapling") || n.includes("tree") || n.includes("plant")) return { icon: Sprout, className: "bg-lime-100 text-lime-700" };
  if (n.includes("bottle") || n.includes("water")) return { icon: GlassWater, className: "bg-lime-600 text-white" };
  return { icon: Gift, className: "bg-lime-600 text-white" };
};

const transactionLook = {
  earned_report: { icon: MapPin, className: "bg-lime-600 text-white", label: "Report" },
  earned_collect: { icon: Truck, className: "bg-lime-600 text-white", label: "Collection" },
  redeemed: { icon: Gift, className: "bg-lime-600 text-white", label: "Redeemed" },
};

export default function RewardsPage() {
  const [user, setUser] = useState<{
    id: number;
    email: string;
    name: string;
  } | null>(null);
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [redeeming, setRedeeming] = useState<number | null>(null);

  // Transactions, rewards and balance load together
  const loadUserData = async (userId: number) => {
    const [fetchedTransactions, fetchedRewards, fetchedBalance] = await Promise.all([
      getRewardTransactions(userId),
      getAvailableRewards(userId),
      getUserBalance(userId),
    ]);
    setTransactions(fetchedTransactions as Transaction[]);
    setRewards(fetchedRewards.filter((r) => r.cost > 0)); // Filter out rewards with 0 points
    setBalance(fetchedBalance);
  };

  useEffect(() => {
    const fetchUserDataAndRewards = async () => {
      setLoading(true);
      try {
        const userEmail = localStorage.getItem("userEmail");
        if (userEmail) {
          const fetchedUser = await getUserByEmail(userEmail);
          if (fetchedUser) {
            setUser(fetchedUser);
            await loadUserData(fetchedUser.id);
          } else {
            toast.error("User not found. Please log in again.");
          }
        } else {
          toast.error("User not logged in. Please log in.");
        }
      } catch (error) {
        console.error("Error fetching user data and rewards:", error);
        toast.error("Failed to load rewards data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDataAndRewards();
  }, []);

  const handleRedeemReward = async (rewardId: number) => {
    if (!user) {
      toast.error("Please log in to redeem rewards.");
      return;
    }

    const reward = rewards.find((r) => r.id === rewardId);
    if (reward && balance >= reward.cost && reward.cost > 0) {
      setRedeeming(rewardId);
      try {
        if (balance < reward.cost) {
          toast.error("Insufficient balance to redeem this reward");
          return;
        }

        // Update database
        await redeemReward(user.id, rewardId);

        // Refresh user data and rewards after redemption
        await refreshUserData();

        toast.success(`You have successfully redeemed: ${reward.name}`);
      } catch (error) {
        console.error("Error redeeming reward:", error);
        toast.error("Failed to redeem reward. Please try again.");
      } finally {
        setRedeeming(null);
      }
    } else {
      toast.error("Insufficient balance or invalid reward cost");
    }
  };

  const handleRedeemAllPoints = async () => {
    if (!user) {
      toast.error("Please log in to redeem points.");
      return;
    }

    if (balance > 0) {
      setRedeeming(0);
      try {
        // Update database
        await redeemReward(user.id, 0);

        // Refresh user data and rewards after redemption
        await refreshUserData();

        toast.success(`You have successfully redeemed all your points!`);
      } catch (error) {
        console.error("Error redeeming all points:", error);
        toast.error("Failed to redeem all points. Please try again.");
      } finally {
        setRedeeming(null);
      }
    } else {
      toast.error("No points available to redeem");
    }
  };

  const refreshUserData = async () => {
    if (user) {
      const fetchedUser = await getUserByEmail(user.email);
      if (fetchedUser) {
        await loadUserData(fetchedUser.id);
      }
    }
  };

  const catalogue = rewards.filter((r) => r.id !== 0);
  const allPoints = rewards.find((r) => r.id === 0);
  const nextReward = catalogue
    .filter((r) => r.cost > balance)
    .sort((a, b) => a.cost - b.cost)[0];
  const earned = transactions.filter((t) => t.type.startsWith("earned")).reduce((s, t) => s + t.amount, 0);
  const spent = transactions.filter((t) => !t.type.startsWith("earned")).reduce((s, t) => s + t.amount, 0);

  if (loading) {
    return (
      <div className="space-y-6 pt-2">
        <div className="skeleton h-12 w-64" />
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_23.75rem]">
          <div className="space-y-6">
            <div className="skeleton h-56 rounded-4xl" />
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-64 rounded-3xl" />
              ))}
            </div>
          </div>
          <div className="skeleton h-96 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Spend your points"
        icon={Gift}
        title="Rewards"
        description="Every report and pickup adds points. Trade them for eco-friendly rewards."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_23.75rem]">
        <div className="space-y-8">
          {/* Balance */}
          <section className="relative isolate overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 p-7 text-ink sm:p-9">
            <div className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />
            <div className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl" />
            <div className="absolute -bottom-28 left-10 -z-10 h-64 w-64 rounded-full bg-lime-300/20 blur-3xl" />
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink-600">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-lime-600 text-white">
                    <Coins className="h-4 w-4" />
                  </span>
                  Reward Balance
                </p>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">{balance}</span>
                  <span className="text-lg font-semibold text-ink-500">Available Points</span>
                </p>
                {nextReward ? (
                  <div className="mt-5 max-w-sm">
                    <div className="flex justify-between text-xs font-semibold text-ink-600">
                      <span>Next: {nextReward.name}</span>
                      <span>{nextReward.cost - balance} pts to go</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/70">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-lime-300 to-lime-400"
                        style={{ width: `${Math.min(100, (balance / nextReward.cost) * 100)}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  catalogue.length > 0 && <p className="mt-5 text-sm font-medium text-lime-700">You can afford every reward. Nice work!</p>
                )}
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-ink-500">Earned</p>
                    <p className="font-display text-xl font-semibold text-lime-700">+{earned}</p>
                  </div>
                  <div>
                    <p className="text-ink-500">Spent</p>
                    <p className="font-display text-xl font-semibold text-ink-700">−{spent}</p>
                  </div>
                </div>
                {allPoints && (
                  <Button
                    onClick={handleRedeemAllPoints}
                    variant="lime"
                    disabled={balance === 0 || redeeming !== null}
                  >
                    <Gift />
                    Redeem All Points
                  </Button>
                )}
              </div>
            </div>
          </section>

          {/* Catalogue */}
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">Available Rewards</h2>
            {catalogue.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
                {catalogue.map((reward) => {
                  const look = rewardLook(reward.name);
                  const Icon = look.icon;
                  const affordable = balance >= reward.cost;
                  return (
                    <div
                      key={reward.id}
                      className="surface group flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                    >
                      <div className="flex items-start justify-between">
                        <span className={cn("grid h-14 w-14 place-items-center rounded-2xl transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-105", look.className)}>
                          <Icon className="h-7 w-7" />
                        </span>
                        <span className="chip bg-lime-100 text-ink">
                          <Coins className="h-3.5 w-3.5" />
                          {reward.cost} points
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{reward.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500">{reward.description}</p>
                      <p className="mt-2 text-xs text-ink-400">{reward.collectionInfo}</p>
                      <div className="mt-auto pt-5">
                        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-ink-50">
                          <div
                            className={cn("h-full rounded-full", affordable ? "bg-lime-600" : "bg-lime-300")}
                            style={{ width: `${Math.min(100, (balance / reward.cost) * 100)}%` }}
                          />
                        </div>
                        <Button
                          onClick={() => handleRedeemReward(reward.id)}
                          className="w-full"
                          variant={affordable ? "default" : "secondary"}
                          disabled={balance < reward.cost || redeeming !== null}
                        >
                          {affordable ? <Gift /> : <Lock />}
                          {redeeming === reward.id ? "Redeeming..." : "Redeem Reward"}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState icon={Gift} title="No rewards available at the moment." description="Check back soon for new rewards." />
            )}
          </section>
        </div>

        {/* Transactions */}
        <aside>
          <div className="surface p-6 xl:sticky xl:top-24">
            <h2 className="font-display text-lg font-semibold tracking-tight">Recent Transactions</h2>
            <p className="text-sm text-ink-500">Points earned and spent.</p>
            {transactions.length > 0 ? (
              <ul className="-mx-2 mt-4 max-h-[36rem] space-y-1 overflow-y-auto">
                {transactions.map((transaction) => {
                  const look = transactionLook[transaction.type] ?? transactionLook.redeemed;
                  const Icon = look.icon;
                  const positive = transaction.type.startsWith("earned");
                  return (
                    <li key={transaction.id} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition hover:bg-ink-50">
                      <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", look.className)}>
                        <Icon className="h-[1.125rem] w-[1.125rem]" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{transaction.description}</p>
                        <p className="text-xs text-ink-400">
                          {look.label} · {transaction.date}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "flex items-center gap-0.5 text-sm font-bold tabular-nums",
                          positive ? "text-ink-700" : "text-ink-400"
                        )}
                      >
                        {positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                        {positive ? "+" : "-"}
                        {transaction.amount}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-6 rounded-2xl bg-ink-50/70 px-4 py-10 text-center text-sm text-ink-400">No transactions yet</div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
