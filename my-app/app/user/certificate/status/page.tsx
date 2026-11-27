"use client";
import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { AlertTriangle, Award, CreditCard, Hourglass, Loader2, PartyPopper, RotateCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import stripe from "@/assets/stripe.png"
import sslcommerz from "@/assets/sslcommerz.png"

const CertificateStatus: React.FC = () => {
  const [paymentStatus, setPaymentStatus] = useState(false);
  const [loading, setLoading] = useState(false);
  const [approved, setApproved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();


  useEffect(() => {
    const checkApprovalStatus = async () => {
      try {
        const userId = parseInt(localStorage.getItem("userId") || "0", 10);
        if (!userId) {
          setError("User information is missing. Please log in.");
          return;
        }

        const response = await fetch("/user/api/certificates/approval-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });

        if (!response.ok) {
          throw new Error("Failed to check approval status.");
        }

        const result = await response.json();
        setApproved(result.approved);

        if (!result.approved) {
          setPaymentStatus(false);
        }
      } catch (error) {
        setError("Failed to fetch approval status. Please try again later.");
      } finally {
        setChecking(false);
      }
    };

    checkApprovalStatus();
  }, []);

  useEffect(() => {
    if (approved) {
      const success = searchParams.get("success");
      if (success === "true") {
        setPaymentStatus(true);
      }
    }
  }, [searchParams, approved]);

  // Demo payment: both methods lead to the app's own payment screen
  const pay = (method: "stripe" | "sslcommerz") => {
    if (!approved) {
      alert("Your certificate has not been approved by the admin yet.");
      return;
    }
    setLoading(true);
    router.push(`/user/payment?type=certificate&amount=500&method=${method}`);
  };

  const handleGenerateCertificate = () => {
    router.push("/user/Badge");
  };

  if (error) {
    return (
      <section className="surface mx-auto max-w-xl p-10 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-rose-50 text-rose-500">
          <AlertTriangle className="h-7 w-7" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold">Error</h2>
        <p className="mt-2 text-ink-500">{error}</p>
        <Button onClick={() => window.location.reload()} variant="outline" className="mt-6">
          <RotateCw />
          Reload
        </Button>
      </section>
    );
  }

  if (checking) {
    return (
      <section className="surface mx-auto max-w-xl p-10 text-center" aria-label="Checking status">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-ink-700" />
        <p className="mt-4 text-sm text-ink-500">Checking your certificate status…</p>
      </section>
    );
  }

  const state = !approved ? "review" : paymentStatus ? "paid" : "pay";
  const look = {
    review: { icon: Hourglass, className: "bg-lime-600 text-white ring-ink-900/10" },
    pay: { icon: CreditCard, className: "bg-lime-600 text-white ring-ink-900/10" },
    paid: { icon: PartyPopper, className: "bg-lime-600 text-white ring-ink-900/10" },
  }[state];
  const Icon = look.icon;

  return (
    <section className="surface relative mx-auto max-w-2xl overflow-hidden p-8 text-center sm:p-12">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-lime-50 to-transparent" />
      <span className={`relative mx-auto grid h-20 w-20 place-items-center rounded-[1.75rem] ring-8 ${look.className}`}>
        <Icon className="h-9 w-9" />
      </span>
      <h2 className="relative mt-6 font-display text-3xl font-semibold tracking-tight">Certificate Status</h2>
      {state === "review" ? (
        <>
          <p className="relative mx-auto mt-3 max-w-md text-ink-500">
            Your answers are under review. Please wait for admin approval.
          </p>
          <p className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-lime-50 px-4 py-2 text-xs font-semibold text-ink-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-600" /> Waiting for review
          </p>
        </>
      ) : state === "paid" ? (
        <div className="relative">
          <p className="mx-auto mt-3 max-w-md text-ink-500">Payment completed successfully!</p>
          <Button onClick={handleGenerateCertificate} size="lg" variant="brand" className="mt-8">
            <Award />
            Generate Certificate
          </Button>
        </div>
      ) : (
        <div className="relative">
          <p className="mx-auto mt-3 max-w-md text-ink-500">
            Approved! Please complete the payment to generate your certificate.
          </p>
          <p className="mt-6 font-display text-4xl font-semibold">Tk 500</p>
          <Button onClick={() => setShowPaymentModal(true)} size="lg" className="mt-6" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
            {loading ? "Processing..." : "Pay Now"}
          </Button>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 text-left">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-in fade-in-0" onClick={() => setShowPaymentModal(false)} />
          <div className="surface relative w-full max-w-md p-6 shadow-lift animate-in fade-in-0 zoom-in-95">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold">Select Payment Method</h2>
                <p className="mt-1 text-sm text-ink-500">Demo checkout: no money is charged.</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowPaymentModal(false)} aria-label="Close" className="-mr-2 -mt-1">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => pay("stripe")}
                className="group flex flex-col items-center gap-3 rounded-3xl bg-ink-50/70 p-5 ring-1 ring-ink-900/[0.06] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lift hover:ring-lime-500"
              >
                <Image src={stripe} alt="Stripe" width={100} height={100} className="h-10 w-24 object-cover" />
                <p className="text-sm font-semibold">Pay with Stripe</p>
              </button>
              <button
                onClick={() => pay("sslcommerz")}
                className="group flex flex-col items-center gap-3 rounded-3xl bg-ink-50/70 p-5 ring-1 ring-ink-900/[0.06] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lift hover:ring-lime-500"
              >
                <Image src={sslcommerz} alt="SSLCommerz" width={100} height={50} className="h-10 w-auto object-contain" />
                <p className="text-sm font-semibold">Pay with SSLCommerz</p>
              </button>
            </div>
            <Button onClick={() => setShowPaymentModal(false)} variant="ghost" className="mt-4 w-full">
              Close
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default function CertificateStatusPage() {
  return (
    <Suspense>
      <CertificateStatus />
    </Suspense>
  );
}
