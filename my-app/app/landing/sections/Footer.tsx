import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/app/Logo";
import stripe from "@/assets/stripe.png";
import sslcommerz from "@/assets/sslcommerz.png";

const columns = [
  {
    title: "Take action",
    links: [
      { label: "Report waste", href: "/user/report" },
      { label: "Collect waste", href: "/user/collect" },
      { label: "Doorstep pickup", href: "/user/residential" },
      { label: "Marketplace", href: "/user/market" },
    ],
  },
  {
    title: "Earn and learn",
    links: [
      { label: "Rewards", href: "/user/rewards" },
      { label: "Leaderboard", href: "/user/leaderboard" },
      { label: "Certificates", href: "/user/certificate/questions" },
      { label: "Recycling AI", href: "/user/recycling-recommendations" },
    ],
  },
];

// Closing call to action with the footer inside the same dark panel
export function Footer() {
  return (
    <footer className="px-3 pb-3">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink pt-20 text-white lg:pt-28 landing-gutter-panel">
        <div className="absolute inset-0 -z-10 bg-grid-light mask-radial opacity-80" />
        <div className="absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] animate-blob rounded-full bg-lime-300/20 blur-[120px]" />
        <div className="absolute -bottom-40 -left-32 -z-10 h-[26rem] w-[26rem] animate-blob rounded-full bg-lime-300/10 blur-[120px] [animation-delay:-7s]" />

        <div className="landing-wrap">
          <div className="reveal grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div>
              <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-balance sm:text-6xl lg:text-[5.25rem]">
                It all starts with{" "}
                <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-lime-300">one.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
                Join the mission for a zero-waste Bangladesh.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/user"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime-300 pl-6 pr-2 text-base font-bold text-ink shadow-glow transition hover:bg-lime-200 active:scale-[0.98]"
                >
                  Open WasteZero
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-600 text-white transition duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-[18px] w-[18px]" />
                  </span>
                </Link>
                <Link
                  href="/user/report"
                  className="inline-flex h-14 items-center rounded-full px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition hover:bg-white/10"
                >
                  Report waste
                </Link>
              </div>
            </div>
            <Image
              src="/sapling-hands.webp"
              alt=""
              width={765}
              height={900}
              unoptimized
              className="mx-auto w-56 animate-float-slow drop-shadow-[0_30px_50px_rgba(116,200,88,0.22)] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,#000_78%,transparent),linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)] sm:w-64 lg:-mb-10 lg:w-full"
            />
          </div>

          <div className="mt-20 grid gap-10 border-t border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <Link href="/landing" className="inline-flex items-center gap-2.5">
                <LogoMark />
                <Wordmark light />
              </Link>
            </div>
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm font-medium text-white/70 transition hover:text-lime-300">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">Payments</p>
              <p className="mt-4 text-sm text-white/50">Demo checkout with</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="grid h-10 place-items-center overflow-hidden rounded-xl bg-white px-1">
                  {/* The Stripe image is square with wide margins, so it is cropped */}
                  <Image src={stripe} alt="Stripe" className="h-10 w-20 object-cover" sizes="80px" />
                </span>
                <span className="grid h-10 place-items-center rounded-xl bg-white px-3">
                  <Image src={sslcommerz} alt="SSLCommerz" className="h-5 w-auto" sizes="100px" />
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} WasteZero Bangladesh</p>
            <a href="#top" className="inline-flex items-center gap-1.5 font-semibold text-white/60 transition hover:text-lime-300">
              Back to top <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
