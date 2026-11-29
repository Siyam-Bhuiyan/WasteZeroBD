import { ArrowRight, MapPin, Recycle } from "lucide-react";

const corners = [
  "left-3 top-3 rounded-tl-xl border-l-2 border-t-2",
  "right-3 top-3 rounded-tr-xl border-r-2 border-t-2",
  "bottom-3 left-3 rounded-bl-xl border-b-2 border-l-2",
  "bottom-3 right-3 rounded-br-xl border-b-2 border-r-2",
];

// The report screen of the app, drawn with HTML and SVG (no images to load)
export function PhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[19rem] sm:max-w-[20.5rem]"
    >
      <div className="absolute inset-x-4 bottom-4 top-16 -z-10 rounded-[3rem] bg-lime-300/30 blur-3xl" />

      <div className="relative rotate-[2deg] rounded-[2.9rem] bg-ink-950 p-[9px] shadow-[0_40px_70px_-30px_rgba(15,32,24,0.5)] ring-1 ring-white/15 transition duration-700 ease-out hover:rotate-0">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-cream text-ink">
          <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[5.5rem] -translate-x-1/2 rounded-full bg-ink-950" />
          <div className="flex items-center justify-between px-7 pt-3.5 text-[0.6875rem] font-bold">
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
              <p className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-ink-400">Step 1 of 3</p>
              <p className="font-display text-[1.0625rem] font-semibold">Report waste</p>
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
            <span className="absolute left-[9%] top-[19%] h-[57%] w-[54%] rounded-2xl border-2 border-lime-300 shadow-[0_0_0_4px_rgba(152,219,124,0.12)]">
              <span className="absolute -top-3 left-2 whitespace-nowrap rounded-full bg-lime-300 px-2 py-0.5 text-[0.625rem] font-bold text-ink">
                Plastic · 94%
              </span>
            </span>
            <span className="absolute left-[58%] top-[66%] h-[20%] w-[33%] rounded-xl border-2 border-dashed border-white/60">
              <span className="absolute -bottom-3 right-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[0.625rem] font-bold text-ink">
                Metal · 88%
              </span>
            </span>
            {/* <span className="absolute inset-x-5 h-[2px] animate-scan rounded-full bg-lime-300 shadow-[0_0_18px_3px_rgba(152,219,124,0.55)]" /> */}
            <span className="absolute left-1/2 top-3.5 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink-950/60 px-2.5 py-1 text-[0.625rem] font-semibold text-white backdrop-blur">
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
                <p className="text-[0.6875rem] text-ink-500">≈ 2.5 kg · Dhanmondi, Dhaka</p>
              </div>
            </div>
            <div className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-full bg-lime-600 text-[0.8125rem] font-semibold text-white">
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
