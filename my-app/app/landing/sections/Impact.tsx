import Image from "next/image";
import { ImpactStats } from "./ImpactStats";

// The panel colour is the picture's sky, so the park scene blends into it
export function Impact() {
  return (
    <section id="impact" className="scroll-mt-24 px-3">
      <div className="relative isolate mx-auto max-w-[1536px] overflow-hidden rounded-[2.5rem] bg-[#E2F8E2] px-5 pb-36 pt-20 sm:pb-[min(30vw,28rem)] text-ink sm:px-8 lg:pt-28">
        {/* The panel is never wider than the picture, so it is never stretched */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10">
          <Image
            src="/impact-park.webp"
            alt=""
            width={1536}
            height={1024}
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <div className="mx-auto max-w-6xl">
          <div className="reveal max-w-2xl">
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
          <div className="reveal">
            <ImpactStats />
          </div>
        </div>
      </div>
    </section>
  );
}
