"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
    return <p className="text-center text-gray-600 mt-12">There is nothing to pay.</p>;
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
    <Card className="max-w-md mx-auto mt-12 p-8 bg-white text-center space-y-4">
      <h1 className="text-2xl font-bold text-green-700">{method} (Demo Payment)</h1>
      <p className="text-gray-600">{payment.label}</p>
      <p className="text-4xl font-bold">Tk {amount}</p>
      <p className="text-sm text-gray-500">This is a demonstration. No money is charged.</p>
      <Button onClick={pay} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white">
        {loading ? "Processing..." : "Pay Now"}
      </Button>
      <Button onClick={() => router.back()} disabled={loading} variant="outline" className="w-full">
        Cancel
      </Button>
    </Card>
  );
}

export default function PaymentPage() {
  return (
    <Suspense>
      <PaymentForm />
    </Suspense>
  );
}
