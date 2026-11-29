import Image from "next/image";
import { ImpactStats } from "./ImpactStats";

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-24 px-3">
      <div className="landing-gutter-panel overflow-hidden rounded-[2.5rem] bg-[#E2F8E2] pb-8 pt-20 text-ink">
        <div className="landing-wrap">
          <div className="reveal max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-lime-600 px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white">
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
          {/* On wide screens the figures rise beside the line under the numbers */}
          <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between 2xl:-mt-6">
            <Image src="/impact-planting.webp" alt="Three volunteers planting a sapling" width={1200} height={630} unoptimized className="reveal h-auto w-full sm:w-[52%] lg:w-[34%]" />
            <Image src="/impact-sorting.webp" alt="Two volunteers sorting waste into three bins" width={1200} height={827} unoptimized className="reveal h-auto w-full sm:w-[42%] lg:w-[26%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
