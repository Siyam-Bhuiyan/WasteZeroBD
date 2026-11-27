"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { ArrowLeft, Loader2, Lock, ReceiptText, ShieldCheck, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/app/EmptyState";
import { LogoMark } from "@/components/app/Logo";
import { formatTk } from "@/lib/waste";

const payments: Record<string, { label: string; next: string }> = {
  certificate: { label: "Certificate fee", next: "/user/certificate/status?success=true" },
  buySell: { label: "Marketplace order", next: "/user/market/success" },
  residential: { label: "Residential cleaning service", next: "/user/residential" },
};

function PaymentForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);

  const type = params.get("type") ?? "";
  const amount = Number(params.get("amount"));
  const method = params.get("method") === "stripe" ? "Stripe" : "SSLCommerz";
  const payment = payments[type];

  if (!payment || !(amount > 0)) {
    return (
      <div className="mx-auto mt-10 max-w-lg">
        <EmptyState
          icon={ReceiptText}
          title="There is nothing to pay."
          description="Payments start from the marketplace, a certificate or a pickup notification."
          action={
            <Button asChild variant="outline">
              <Link href="/user">Back to home</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const pay = async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      toast.error("Please log in to pay.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/user/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, amount, type, notificationId: params.get("notification") }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      toast.success("Payment successful.");
      router.replace(payment.next);
    } catch (error: any) {
      toast.error(error.message || "Payment failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-6 pt-6 md:grid-cols-2">
      {/* Card art */}
      <div className="relative isolate flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 p-8 text-ink">
        <div className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />
        <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 animate-blob rounded-full bg-lime-300/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 -z-10 h-64 w-64 animate-blob rounded-full bg-lime-300/10 blur-3xl [animation-delay:-8s]" />
        <div className="flex items-center justify-between">
          <span className="chip bg-white/70 text-lime-700 ring-1 ring-lime-700/20">
            <Wallet className="h-3.5 w-3.5" /> Demo mode
          </span>
          <LogoMark />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">{method} (Demo Payment)</h1>
          <p className="mt-1 text-sm text-ink-500">Secure checkout simulation for WasteZero.</p>
          <div className="mt-6 h-9 w-12 rounded-lg bg-gradient-to-br from-lime-200 to-lime-400 opacity-90" />
          <p className="mt-5 font-mono text-lg tracking-[0.2em] text-ink-700">•••• •••• •••• 2026</p>
        </div>
      </div>

      {/* Summary */}
      <div className="surface flex flex-col p-8">
        <p className="text-sm font-semibold text-ink-500">You are paying for</p>
        <p className="mt-1 font-display text-xl font-semibold">{payment.label}</p>
        <div className="mt-6 rounded-3xl bg-ink-50/70 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">Amount</p>
          <p className="mt-1 font-display text-5xl font-semibold tracking-tight tabular-nums">{formatTk(amount)}</p>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-ink-500">
          <ShieldCheck className="h-4 w-4 shrink-0 text-ink-700" />
          This is a demonstration. No money is charged.
        </p>
        <div className="mt-auto space-y-3 pt-8">
          <Button onClick={pay} disabled={loading} size="lg" variant="brand" className="w-full">
            {loading ? <Loader2 className="animate-spin" /> : <Lock />}
            {loading ? "Processing..." : "Pay Now"}
          </Button>
          <Button onClick={() => router.back()} disabled={loading} variant="ghost" className="w-full">
            <ArrowLeft />
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense>
      <PaymentForm />
    </Suspense>
  );
}
