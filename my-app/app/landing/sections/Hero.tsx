import Link from "next/link";
import { ArrowRight, Check, MapPin, Recycle } from "lucide-react";

const promises = ["Free to use", "AI-checked", "All Bangladesh"];

export function Hero() {
  return (
    <section className="px-3 pt-3">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink text-white">
        {/* Backdrop: grid and two slow glows */}
        <div className="absolute inset-0 -z-10 bg-grid-light mask-radial" />
        <div className="absolute -left-48 -top-48 -z-10 h-[36rem] w-[36rem] animate-blob rounded-full bg-lime-300/10 blur-[120px]" />
        <div className="absolute -bottom-56 -right-40 -z-10 h-[32rem] w-[32rem] animate-blob rounded-full bg-lime-300/20 blur-[120px] [animation-delay:-9s]" />

        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-28 lg:pt-44">
          <div className="text-center lg:text-left">
            <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white/[0.07] py-1.5 pl-2 pr-3.5 text-xs font-semibold text-white/80 ring-1 ring-white/10 backdrop-blur">
              {/* Tiny Bangladesh flag */}
              <span className="relative h-3 w-5 overflow-hidden rounded-[3px] bg-[#006A4E]" aria-hidden="true">
                <span className="absolute left-[45%] top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41]" />
              </span>
              Built for a zero-waste Bangladesh
            </p>

            <h1 className="mt-7 animate-fade-up text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.04em] text-balance [animation-delay:80ms] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              Clean streets start with{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-lime-300">one photo.</span>
                <svg
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-lime-300/80"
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

            <p className="mx-auto mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/60 text-pretty [animation-delay:160ms] lg:mx-0">
              Report waste. Get it collected. Earn points.
            </p>

            <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:240ms] lg:justify-start">
              <Link
                href="/user/report"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime-300 pl-6 pr-2 text-base font-bold text-ink shadow-glow transition hover:bg-lime-200 active:scale-[0.98]"
              >
                Start reporting
                <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-600 text-white transition duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-[18px] w-[18px]" />
                </span>
              </Link>
              <Link
                href="/user"
                className="inline-flex h-14 items-center rounded-full px-6 text-base font-semibold text-white ring-1 ring-inset ring-white/20 transition hover:bg-white/10"
              >
                Explore the app
              </Link>
            </div>

            <ul className="mt-10 flex animate-fade-up flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/60 [animation-delay:320ms] lg:justify-start">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-lime-300/15 text-lime-300">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

const corners = [
  "left-3 top-3 rounded-tl-xl border-l-2 border-t-2",
  "right-3 top-3 rounded-tr-xl border-r-2 border-t-2",
  "bottom-3 left-3 rounded-bl-xl border-b-2 border-l-2",
  "bottom-3 right-3 rounded-br-xl border-b-2 border-r-2",
];

// The report screen of the app, drawn with HTML and SVG (no images to load)
function PhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[19rem] animate-fade-up [animation-delay:200ms] sm:max-w-[20.5rem]"
    >
      <div className="absolute inset-x-4 bottom-4 top-16 -z-10 rounded-[3rem] bg-lime-300/30 blur-3xl" />

      <div className="relative rotate-[2deg] rounded-[2.9rem] bg-ink-950 p-[9px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/15 transition duration-700 ease-out hover:rotate-0">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-cream text-ink">
          <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[5.5rem] -translate-x-1/2 rounded-full bg-ink-950" />
          <div className="flex items-center justify-between px-7 pt-3.5 text-[11px] font-bold">
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              <span className="flex items-end gap-[2px]">
                {[4, 6, 8, 10].map((h) => (
                  <span key={h} className="w-[3px] rounded-sm bg-ink" style={{ height: h }} />
                ))}
              </span>
              <span className="h-[11px] w-[22px] rounded-[3px] border-[1.5px] border-ink/80 p-[1.5px]">
                <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
              </span>
            </span>
          </div>

          <div className="flex items-center justify-between px-4 pb-3 pt-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">Step 1 of 3</p>
              <p className="font-display text-[17px] font-semibold">Report waste</p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-600 text-white">
              <MapPin className="h-4 w-4" />
            </span>
          </div>

          {/* Camera view with AI detections */}
          <div className="relative mx-3 aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#1F3D2E] to-ink-950">
            <WasteScene />
            {corners.map((c) => (
              <span key={c} className={`absolute h-6 w-6 border-white/70 ${c}`} />
            ))}
            <span className="absolute left-[9%] top-[14%] h-[61%] w-[54%] rounded-2xl border-2 border-lime-300 shadow-[0_0_0_4px_rgba(152,219,124,0.12)]">
              <span className="absolute -top-3 left-2 rounded-full bg-lime-300 px-2 py-0.5 text-[10px] font-bold text-ink">
                Plastic · 94%
              </span>
            </span>
            <span className="absolute left-[58%] top-[66%] h-[20%] w-[33%] rounded-xl border-2 border-dashed border-white/60">
              <span className="absolute -bottom-3 right-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-ink">
                Metal · 88%
              </span>
            </span>
            {/* <span className="absolute inset-x-5 h-[2px] animate-scan rounded-full bg-lime-300 shadow-[0_0_18px_3px_rgba(152,219,124,0.55)]" /> */}
            <span className="absolute left-1/2 top-3.5 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink-950/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" />
              AI scanning
            </span>
          </div>

          <div className="m-3 rounded-2xl bg-white p-3 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-600 text-white">
                <Recycle className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">Plastic bottles</p>
                <p className="text-[11px] text-ink-500">≈ 2.5 kg · Dhanmondi, Dhaka</p>
              </div>
            </div>
            <div className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-full bg-lime-600 text-[13px] font-semibold text-white">
              Submit report <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// A plastic bottle, a can and crumpled paper on the ground
function WasteScene() {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="wz-scene-light" cx="50%" cy="35%" r="65%">
          <stop offset="0" stopColor="#3F7A5A" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0A1610" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="250" fill="url(#wz-scene-light)" />
      <path d="M0 196Q100 182 200 196V250H0Z" fill="#0A1610" fillOpacity=".55" />
      <path d="M176 58c-14 2-22 12-20 26 14-2 22-12 20-26Z" fill="#98DB7C" fillOpacity=".22" />
      <path d="M22 70c10 0 17 8 16 18-10 0-17-8-16-18Z" fill="#98DB7C" fillOpacity=".14" />
      <ellipse cx="78" cy="196" rx="52" ry="7" fill="#000" fillOpacity=".35" />
      <ellipse cx="150" cy="205" rx="30" ry="5" fill="#000" fillOpacity=".35" />

      <g transform="translate(78 122) rotate(-28)">
        <rect x="-19" y="-58" width="38" height="112" rx="15" fill="#C6EBB6" fillOpacity=".2" stroke="#E1F5D8" strokeOpacity=".75" strokeWidth="2" />
        <path d="M-9-58v-10H9v10" fill="#C6EBB6" fillOpacity=".22" stroke="#E1F5D8" strokeOpacity=".75" strokeWidth="2" />
        <rect x="-11" y="-80" width="22" height="13" rx="4" fill="#98DB7C" />
        <rect x="-19" y="-6" width="38" height="28" fill="#74C858" fillOpacity=".5" />
        <rect x="-11" y="-48" width="6" height="88" rx="3" fill="#fff" fillOpacity=".35" />
      </g>

      <g transform="translate(150 190) rotate(78)">
        <rect x="-14" y="-26" width="28" height="52" rx="5" fill="#7A9081" />
        <rect x="-14" y="-26" width="28" height="7" rx="3" fill="#CBD7CF" />
        <path d="M-14 4h28" stroke="#33443A" strokeWidth="3" strokeOpacity=".6" />
        <rect x="-9" y="-18" width="4" height="36" rx="2" fill="#fff" fillOpacity=".35" />
      </g>

      <g transform="translate(36 210)">
        <path d="M-19-2-13-15-3-12 5-21 14-13 22-10 18 1 23 9 10 12 3 18-7 11-17 12-15 4Z" fill="#E5ECE7" stroke="#F3F6F4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M-13-15-4-1-15 4M-4-1 5-21M-4-1 10 12M-4-1 14-13 18 1 3 4" stroke="#A5B8AB" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
