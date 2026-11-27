import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Coins, MapPin } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { Accent } from "./ui";

const points = [
  { icon: Camera, label: "Snap a photo, AI sorts it" },
  { icon: MapPin, label: "Pin it on the map" },
  { icon: Coins, label: "Earn points for every report" },
];

// The phone, on a pale panel framed by leaves
export function AppPreview() {
  return (
    <section className="px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="reveal">
          <span className="eyebrow">The app</span>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
            A cleaner city, in your <Accent>pocket</Accent>.
          </h2>
          <ul className="mt-8 space-y-3">
            {points.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-[15px] font-semibold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-600 text-white">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <Link
            href="/user/report"
            className="group mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-lime-600 px-6 text-sm font-bold text-white transition hover:bg-lime-700"
          >
            Try it now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="reveal relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 px-6 py-12 sm:py-16">
          <Image src="/leaves-side.webp" alt="" width={867} height={1300} unoptimized className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-auto max-w-none -translate-x-[18%] sm:translate-x-0" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -right-4 -z-10 w-[55%] -scale-x-100">
            <Image src="/leaves-corner.webp" alt="" width={900} height={828} unoptimized className="h-auto w-full origin-bottom-left animate-sway" />
          </div>
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
