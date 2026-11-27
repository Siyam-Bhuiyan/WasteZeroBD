import { ImpactStats } from "./ImpactStats";

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-24 px-3">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-lime-200 px-5 py-20 text-ink sm:px-8 lg:py-28">
        <div className="absolute inset-0 -z-10 bg-dots opacity-60 mask-radial" />
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
        <div className="mx-auto max-w-6xl">
          <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-lime-600 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-lime-300" />
                  <span className="relative h-2 w-2 rounded-full bg-lime-300" />
                </span>
                Live from the community
              </span>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
                Small actions,{" "}
                <span className="font-serif text-[1.06em] font-normal italic tracking-normal">adding up</span>.
              </h2>
            </div>
            <p className="max-w-sm text-lg leading-relaxed text-ink/70">
              Live from the WasteZero database.
            </p>
          </div>
          <div className="reveal">
            <ImpactStats />
          </div>
        </div>
      </div>
    </section>
  );
}
