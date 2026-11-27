import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const promises = ["Free to use", "AI-checked", "All Bangladesh"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-lime-100 via-lime-50 to-transparent text-ink">
        {/* Leaves growing out of the bottom corners */}
        <Image src="/leaves-corner.webp" alt="" width={900} height={828} unoptimized priority className="pointer-events-none absolute bottom-0 -left-5 -z-10 h-auto w-[clamp(8rem,22vw,30rem)] origin-bottom-left animate-sway" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -right-5 -z-10 w-[clamp(7rem,18vw,24rem)] -scale-x-100">
          <Image src="/leaves-corner.webp" alt="" width={900} height={828} unoptimized className="h-auto w-full origin-bottom-left animate-sway [animation-delay:-4s]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-24 pt-28 sm:px-8 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-28 lg:pt-32">
          <div className="text-center lg:text-left">
            <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-3.5 text-xs font-semibold text-ink-700 shadow-sm ring-1 ring-lime-700/15">
              {/* Tiny Bangladesh flag */}
              <span className="relative h-3 w-5 overflow-hidden rounded-[3px] bg-[#006A4E]" aria-hidden="true">
                <span className="absolute left-[45%] top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41]" />
              </span>
              Built for a zero-waste Bangladesh
            </p>

            <h1 className="mt-7 animate-fade-up text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.04em] text-balance [animation-delay:80ms] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              Clean streets start with{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-lime-600">one photo.</span>
                <svg
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-lime-500"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C40 4 84 3 118 6s68 4 99-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={1}
                    className="animate-draw [stroke-dasharray:1]"
                  />
                </svg>
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-600 text-pretty [animation-delay:160ms] lg:mx-0">
              Report waste. Get it collected. Earn points.
            </p>

            <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:240ms] lg:justify-start">
              <Link
                href="/user/report"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime-600 pl-6 pr-2 text-base font-bold text-white shadow-glow transition hover:bg-lime-700 active:scale-[0.98]"
              >
                Start reporting
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-lime-700 transition duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-[18px] w-[18px]" />
                </span>
              </Link>
              <Link
                href="/user"
                className="inline-flex h-14 items-center rounded-full bg-white px-6 text-base font-semibold text-ink shadow-sm ring-1 ring-inset ring-lime-700/20 transition hover:bg-lime-50"
              >
                Explore the app
              </Link>
            </div>

            <ul className="mt-10 flex animate-fade-up flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-ink-600 [animation-delay:320ms] lg:justify-start">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-lime-600 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-fit animate-fade-up [animation-delay:200ms]">
            {/* soft shape behind the illustration */}
            <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 -z-10 h-[108%] w-auto -translate-x-1/2 -translate-y-1/2 text-lime-200/70" aria-hidden="true">
              <path fill="currentColor" d="M47-61c14 8 29 18 35 33s3 34-6 49-24 27-40 36-34 14-50 8-30-22-39-39-14-35-10-52 18-32 34-40 33-8 47-4 15 1 29 9Z" transform="translate(100 100)" />
            </svg>
            <Image src="/hero-recycler.webp" alt="" width={964} height={1300} unoptimized priority className="h-auto w-full max-w-[18rem] sm:max-w-[24rem] lg:h-[min(72svh,40rem)] lg:w-auto lg:max-w-none" />
          </div>
        </div>
    </section>
  );
}
