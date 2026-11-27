import Link from "next/link";
import { ArrowUpRight, Banknote, Camera, PackageSearch, ShoppingCart, Store, Tag, Truck } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";

const steps = [
  { icon: Camera, title: "List it", text: "Add a photo, the type of material, quantity and your price." },
  { icon: PackageSearch, title: "Buyers browse", text: "Recyclers and makers search by material and area." },
  { icon: Truck, title: "Hand it over", text: "Pay at checkout and arrange pickup with the seller." },
];

export default function WasteMarketplace() {
  return (
    <div>
      <PageHeader
        eyebrow="Waste marketplace"
        icon={Store}
        title="Welcome to Waste Marketplace"
        description="One person's waste is another's raw material. Buy recyclables or sell yours to people who can use them."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/user/market/buy"
          className="group relative isolate flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 p-8 text-ink transition duration-500 hover:-translate-y-1 hover:shadow-lift"
        >
          <div className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />
          <div className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-lime-300/25 blur-3xl transition duration-700 group-hover:scale-125" />
          <div className="flex items-start justify-between">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime-600 text-white">
              <ShoppingCart className="h-6 w-6" />
            </span>
            <ArrowUpRight className="h-7 w-7 text-lime-700 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-700" />
          </div>
          <div>
            <h2 className="font-display text-4xl font-semibold tracking-tight">Buy Waste</h2>
            <p className="mt-2 max-w-sm text-ink-600">Plastic, metal, paper, electronics and organics from sellers near you.</p>
          </div>
        </Link>

        <Link
          href="/user/market/sell"
          className="group relative isolate flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-4xl bg-lime-200 p-8 text-ink transition duration-500 hover:-translate-y-1 hover:shadow-lift"
        >
          <div className="absolute inset-0 -z-10 bg-dots opacity-40 mask-radial" />
          <div className="absolute -bottom-20 -right-10 -z-10 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl transition duration-700 group-hover:scale-125" />
          <div className="flex items-start justify-between">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime-600 text-white">
              <Tag className="h-6 w-6" />
            </span>
            <ArrowUpRight className="h-7 w-7 text-ink/40 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink" />
          </div>
          <div>
            <h2 className="font-display text-4xl font-semibold tracking-tight">Sell Waste</h2>
            <p className="mt-2 max-w-sm text-ink/65">Turn sorted recyclables into income. Listing takes under a minute.</p>
          </div>
        </Link>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">How selling works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="surface p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime-600 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-4xl font-semibold text-ink-100">0{i + 1}</span>
              </div>
              <p className="mt-4 font-display text-lg font-semibold">{title}</p>
              <p className="mt-1 text-sm text-ink-500">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-ink-400">
          <Banknote className="h-4 w-4" /> Payments are in demo mode: no money is charged.
        </p>
      </section>
    </div>
  );
}
