"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ImageOff, Minus, Plus, ShieldCheck, ShoppingCart, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { cn } from "@/lib/utils";
import { formatTk, wasteTone } from "@/lib/waste";

// Define the TypeScript type for cart items
interface CartItem {
  id: number;
  title: string;
  description: string;
  location: string;
  wasteType: string;
  price: number;
  quantity: number;
  seller: string;
  sellerEmail: string;
  imageUrl: string;
}

const Cart = () => {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<CartItem[]>([]);

  // Fetch all waste listings from the backend
  const fetchListings = async () => {
    try {
      const response = await fetch("/user/api/market/buy", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const data = await response.json();
        setListings(data);
      } else {
        console.error("Failed to fetch listings");
        toast.error("Failed to fetch listings");
      }
    } catch (error) {
      console.error("Error fetching listings:", error);
      toast.error("Error fetching listings");
    }
  };

  // Sync cart items from localStorage and decorate with listing details
  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      const cart = JSON.parse(savedCart) as CartItem[];
      setCartItems(cart);
    }
    fetchListings().finally(() => setLoading(false));
  }, []);

  const getDecoratedCartItems = () => {
    return cartItems.map((cartItem) => {
      const matchedListing = listings.find((listing) => listing.id === cartItem.id);
      return matchedListing
        ? { ...cartItem, imageUrl: matchedListing.imageUrl || cartItem.imageUrl }
        : cartItem; // Fallback to cart item if listing not found
    });
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedCart = cartItems.map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const removeItem = (productId: number) => {
    const updatedCart = cartItems.filter((item) => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const decoratedCartItems = getDecoratedCartItems();
  const units = cartItems.reduce((n, item) => n + item.quantity, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Marketplace"
        icon={ShoppingCart}
        title="Shopping Cart"
        description={units ? `${units} unit${units === 1 ? "" : "s"} from ${cartItems.length} listing${cartItems.length === 1 ? "" : "s"}.` : undefined}
        actions={
          <Button onClick={() => router.push("/user/market/buy")} variant="outline">
            <ArrowLeft />
            Back to Shopping
          </Button>
        }
      />

      {loading ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="skeleton h-32 rounded-3xl" />
            ))}
          </div>
          <div className="skeleton h-72 rounded-3xl" />
        </div>
      ) : decoratedCartItems.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Find recyclable materials from sellers near you."
          action={
            <Button onClick={() => router.push("/user/market/buy")}>
              Continue Shopping
              <ArrowRight />
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22.5rem]">
          <ul className="space-y-4">
            {decoratedCartItems.map((item) => (
              <li key={item.id} className="surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="h-24 w-full shrink-0 overflow-hidden rounded-2xl bg-ink-50 sm:w-24">
                  {item.imageUrl && item.imageUrl !== "/placeholder.jpg" ? (
                    <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-ink-300">
                      <ImageOff className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-lg font-semibold tracking-tight">{item.title}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
                    <span className={cn("chip capitalize", wasteTone(item.wasteType))}>{item.wasteType}</span>
                    <span className="font-semibold text-ink-600">{formatTk(item.price)} / unit</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center gap-1 rounded-full bg-ink-50 p-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Fewer"
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink shadow-sm transition hover:bg-ink-100 disabled:opacity-40"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="More"
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink shadow-sm transition hover:bg-ink-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="w-24 text-right font-display text-lg font-semibold tabular-nums">{formatTk(item.price * item.quantity)}</p>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove"
                    className="grid h-9 w-9 place-items-center rounded-full text-ink-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-[1.125rem] w-[1.125rem]" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <aside>
            <div className="surface p-6 xl:sticky xl:top-24">
              <h2 className="font-display text-lg font-semibold tracking-tight">Order Summary</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {decoratedCartItems.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4">
                    <span className="truncate text-ink-600">
                      {item.title} <span className="text-ink-400">×{item.quantity}</span>
                    </span>
                    <span className="font-semibold tabular-nums">{formatTk(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-end justify-between border-t border-dashed border-ink-900/15 pt-5">
                <span className="text-sm font-semibold text-ink-500">Total</span>
                <span className="font-display text-3xl font-semibold tabular-nums">{formatTk(calculateTotal())}</span>
              </div>
              <Button onClick={() => router.push("/user/market/checkout")} size="lg" className="mt-6 w-full">
                Proceed to Checkout
                <ArrowRight />
              </Button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Demo payment, no money is charged
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
