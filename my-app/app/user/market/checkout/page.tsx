"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CreditCard, Lock, MapPin, Truck } from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { formatTk } from "@/lib/waste";

const steps = ["Cart", "Details", "Payment"];

const CheckoutForm = () => {
  const router = useRouter();
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<{ id: number; title: string; price: number; quantity: number }[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cartItems") || "[]");
    setItems(cart);
    setTotal(cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0));
  }, []);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckout = (e: React.FormEvent) => {
    // Prevent the default form submission behavior
    e.preventDefault();
    if (!total) {
      toast.error("Your cart is empty.");
      return;
    }
    if (!localStorage.getItem("userEmail")) {
      toast.error("Please log in to place an order.");
      return;
    }
    router.push(`/user/payment?type=buySell&amount=${total}`);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Marketplace"
        icon={Truck}
        title="Checkout"
        description="Where should the seller deliver your order?"
        actions={
          <Button onClick={() => router.back()} variant="outline">
            <ArrowLeft />
            Back to Cart
          </Button>
        }
      />

      {/* Progress */}
      <ol className="mb-6 flex items-center gap-2 text-sm">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span
              className={
                i < 1
                  ? "grid h-7 w-7 place-items-center rounded-full bg-lime-600 text-xs font-bold text-white"
                  : i === 1
                    ? "grid h-7 w-7 place-items-center rounded-full bg-lime-600 text-xs font-bold text-white"
                    : "grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-bold text-ink-400 ring-1 ring-ink-900/10"
              }
            >
              {i + 1}
            </span>
            <span className={i === 1 ? "font-semibold text-ink" : "font-medium text-ink-400"}>{step}</span>
            {i < steps.length - 1 && <span className="mx-1 h-px w-8 bg-ink-900/15 sm:w-14" />}
          </li>
        ))}
      </ol>

      <form onSubmit={handleCheckout} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
        <section className="surface p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
            <MapPin className="h-5 w-5 text-ink-700" /> Delivery details
          </h2>
          <div className="mt-6 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="field-label">Full Name</label>
                <input id="fullName" type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="field" />
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleInputChange} className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="field-label">Phone</label>
              <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="field" placeholder="01XXXXXXXXX" />
            </div>
            <div>
              <label htmlFor="address" className="field-label">Address</label>
              <textarea id="address" name="address" value={formData.address} onChange={handleInputChange} className="field resize-none" rows={3} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="city" className="field-label">City</label>
                <input id="city" type="text" name="city" value={formData.city} onChange={handleInputChange} className="field" />
              </div>
              <div>
                <label htmlFor="state" className="field-label">Division</label>
                <input id="state" type="text" name="state" value={formData.state} onChange={handleInputChange} className="field" />
              </div>
            </div>
          </div>
        </section>

        <aside>
          <div className="surface p-6 xl:sticky xl:top-24">
            <h2 className="font-display text-lg font-semibold tracking-tight">Your order</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span className="truncate text-ink-600">
                    {item.title} <span className="text-ink-400">×{item.quantity}</span>
                  </span>
                  <span className="font-semibold tabular-nums">{formatTk(item.price * item.quantity)}</span>
                </li>
              ))}
              {items.length === 0 && <li className="text-ink-400">Your cart is empty.</li>}
            </ul>
            <p className="mt-5 border-t border-dashed border-ink-900/15 pt-5 text-right font-display text-2xl font-semibold tabular-nums">
              Order total: {formatTk(total)}
            </p>

            <Button type="submit" size="lg" className="mt-5 w-full">
              <CreditCard />
              Confirm Order
              <ArrowRight />
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-400">
              <Lock className="h-3.5 w-3.5" /> Next: demo payment, no money is charged
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default CheckoutForm;
