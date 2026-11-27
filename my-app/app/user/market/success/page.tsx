"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
  // The order is paid, so the cart is emptied
  useEffect(() => {
    localStorage.removeItem("cartItems");
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <CheckCircle className="h-20 w-20 text-green-500 mb-6" />
      <h1 className="text-3xl font-bold text-green-700 mb-3">Payment successful</h1>
      <p className="text-gray-600 mb-8">Your order has been placed. The seller will contact you.</p>
      <div className="flex gap-4">
        <Link href="/user/market/buy" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
          Continue Shopping
        </Link>
        <Link href="/user/market" className="border border-green-600 text-green-700 px-6 py-2 rounded-lg">
          Marketplace
        </Link>
      </div>
    </div>
  );
}
