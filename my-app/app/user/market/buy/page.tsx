"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { ImageOff, MapPin, PackageSearch, Search, ShoppingCart, Tag } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { cn } from "@/lib/utils";
import { formatTk, initials, wasteTone } from "@/lib/waste";

interface WasteProduct {
  id: number;
  title: string;
  description: string;
  location: string;
  wasteType: string;
  price: number;
  seller: string;
  sellerEmail: string;
  imageUrl: string;
  quantity?: number;
}

const categories = [
  { value: "all", label: "All" },
  { value: "plastic", label: "Plastic" },
  { value: "metal", label: "Metal" },
  { value: "paper", label: "Paper" },
  { value: "electronic", label: "Electronic" },
  { value: "organic", label: "Organic" },
];

const BuyWaste = () => {
  const router = useRouter();
  const [wasteProducts, setWasteProducts] = useState<WasteProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartItems, setCartItems] = useState<WasteProduct[]>([]);

  const fetchWasteProducts = async () => {
    try {
      const response = await fetch("/user/api/market/buy", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const data = await response.json();
        setWasteProducts(data);
      } else {
        toast.error("Failed to load products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Error fetching products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWasteProducts();

    // Load cart items from localStorage
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  const filteredProducts = wasteProducts.filter(
    (product) =>
      (selectedCategory === "all" || product.wasteType === selectedCategory) &&
      (product.title?.toLowerCase() || "").includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: WasteProduct) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Increment the quantity if the item already exists in the cart
        const updatedItems = prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item
        );
        localStorage.setItem("cartItems", JSON.stringify(updatedItems));
        return updatedItems;
      }

      // Add the item with an initial quantity of 1 if it's not in the cart
      const newItems = [...prevItems, { ...product, quantity: 1 }];
      localStorage.setItem("cartItems", JSON.stringify(newItems));
      return newItems;
    });

    toast.success("Added to cart!");
  };

  return (
    <div>
      <PageHeader
        eyebrow="Marketplace"
        icon={ShoppingCart}
        title="Buy recyclables"
        description="Browse sorted materials listed by people and businesses across Bangladesh."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/user/market/sell">
                <Tag />
                Sell waste
              </Link>
            </Button>
            <Button onClick={() => router.push("/user/market/cart")}>
              <ShoppingCart />
              Cart ({cartItems.length})
            </Button>
          </>
        }
      />

      {/* Search and categories */}
      <div className="surface mb-6 flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            placeholder="Search waste products..."
            className="field border-transparent bg-ink-50/70 pl-11 focus:bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-2xl bg-ink-50/70 p-1 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setSelectedCategory(c.value)}
              className={cn(
                "whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition",
                selectedCategory === c.value ? "bg-white text-ink shadow-soft" : "text-ink-500 hover:text-ink"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="surface overflow-hidden">
              <div className="skeleton aspect-[4/3] rounded-none" />
              <div className="space-y-3 p-5">
                <span className="skeleton block h-5 w-2/3" />
                <span className="skeleton block h-3.5 w-full" />
                <span className="skeleton block h-9 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          icon={PackageSearch}
          title="No products found matching your criteria"
          description="Try another search or category, or list something yourself."
          action={
            <Button asChild>
              <Link href="/user/market/sell">
                <Tag /> Sell waste
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="surface group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-50">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.title || "Product Image"}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-ink-300">
                    <ImageOff className="h-8 w-8" />
                  </div>
                )}
                <span className={cn("chip absolute left-3 top-3 capitalize shadow-soft", wasteTone(product.wasteType))}>
                  {product.wasteType}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-1 font-display text-lg font-semibold tracking-tight">{product.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-ink-500">{product.description}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-ink-500">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime-600 text-[0.625rem] font-bold text-white">
                    {initials(product.seller)}
                  </span>
                  <span className="truncate font-semibold text-ink-700">{product.seller}</span>
                  <span className="text-ink-300">·</span>
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{product.location}</span>
                </div>
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <p>
                    <span className="font-display text-2xl font-semibold tracking-tight">{formatTk(product.price)}</span>
                    <span className="text-xs text-ink-400"> / unit</span>
                  </p>
                  <Button onClick={() => addToCart(product)} size="sm" className="h-9">
                    <ShoppingCart />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyWaste;
