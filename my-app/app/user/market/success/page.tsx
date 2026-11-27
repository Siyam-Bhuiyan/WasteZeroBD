"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Check, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OrderSuccessPage() {
  // The order is paid, so the cart is emptied
  useEffect(() => {
    localStorage.removeItem("cartItems");
  }, []);

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-10">
      <div className="surface relative w-full max-w-lg overflow-hidden px-8 pb-10 pt-14 text-center">
        <div className="absolute inset-x-0 top-0 -z-0 h-40 bg-gradient-to-b from-lime-100 to-transparent" />
        <div className="relative mx-auto grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime-300/40" />
          <span className="relative grid h-24 w-24 animate-pop-in place-items-center rounded-full bg-lime-600 text-white shadow-glow">
            <Check className="h-11 w-11" strokeWidth={3} />
          </span>
        </div>
        <h1 className="relative mt-8 font-display text-3xl font-semibold tracking-tight">Payment successful</h1>
        <p className="relative mt-2 text-ink-500">Your order has been placed. The seller will contact you.</p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/user/market/buy">
              Continue Shopping <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/user/market">
              <Store /> Marketplace
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
