import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { Accent, SectionHeading } from "./ui";
import avatar1 from "../assets/avatar-1.png";
import avatar2 from "../assets/avatar-2.png";
import avatar3 from "../assets/avatar-3.png";
import avatar4 from "../assets/avatar-4.png";
import avatar5 from "../assets/avatar-5.png";
import avatar6 from "../assets/avatar-6.png";
import avatar7 from "../assets/avatar-7.png";
import avatar8 from "../assets/avatar-8.png";
import avatar9 from "../assets/avatar-9.png";

type Testimonial = { text: string; avatar: StaticImageData; name: string; username: string };

const testimonials: Testimonial[] = [
  {
    text: "Waste Zero Bangladesh has given me a sense of purpose.",
    avatar: avatar1,
    name: "তানভীর ইসলাম",
    username: "@tanvir123",
  },
  {
    text: "This app has brought our neighborhood together.",
    avatar: avatar2,
    name: "মাহিন আহমেদ",
    username: "@mahinahmed",
  },
  {
    text: "Knowing that my efforts are appreciated motivates me every day.",
    avatar: avatar3,
    name: "ফারহান হোসেন",
    username: "@farhan07",
  },
  {
    text: "Small actions can lead to big changes.",
    avatar: avatar4,
    name: "আফরিন খান",
    username: "@afrin_khan",
  },
  {
    text: "Waste Zero Bangladesh gave me a platform to teach my kids about sustainability.",
    avatar: avatar5,
    name: "নাইমা রহমান",
    username: "@naima.r",
  },
  {
    text: "The leaderboard is such a motivating feature.",
    avatar: avatar6,
    name: "রিদওয়ান আলী",
    username: "@ridwan_bondhu",
  },
  {
    text: "This app is more than a tool; it’s a movement.",
    avatar: avatar7,
    name: "নূরুল ইসলাম",
    username: "@nurul.in",
  },
  {
    text: "I never thought an app could inspire such change.",
    avatar: avatar8,
    name: "শারমিন আক্তার",
    username: "@sharmin1998",
  },
  {
    text: "I feel hopeful for a greener and cleaner Bangladesh.",
    avatar: avatar9,
    name: "আরিফুল ইসলাম",
    username: "@ariful.zero",
  },
];

// One column that scrolls upwards forever (pauses on hover)
function Column({ items, duration, className }: { items: Testimonial[]; duration: string; className?: string }) {
  return (
    <div className={className}>
      <div className="marquee-track flex animate-marquee-y flex-col gap-5 pb-5" style={{ animationDuration: duration }}>
        {[0, 1].map((copy) =>
          items.map((t) => (
            <figure key={`${copy}-${t.username}`} aria-hidden={copy === 1 || undefined} className="surface p-6">
              <blockquote className="text-[0.9375rem] leading-relaxed text-ink-700">“{t.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Image src={t.avatar} alt="" width={44} height={44} sizes="44px" className="h-11 w-11 rounded-full bg-ink-50 object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{t.name}</p>
                  <p className="truncate text-sm text-ink-400">{t.username}</p>
                </div>
              </figcaption>
            </figure>
          ))
        )}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="voices" className="landing-gutter scroll-mt-24 py-20 lg:py-28">
      <div className="landing-wrap">
        <SectionHeading
          eyebrow="Community voices"
          title={
            <>
              What our users <Accent>say</Accent>.
            </>
          }
        />
        <div
          className={cn(
            "reveal mt-14 grid max-h-[26rem] gap-5 overflow-hidden md:grid-cols-2 lg:grid-cols-3",
            "[mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]"
          )}
        >
          <Column items={testimonials.slice(0, 3)} duration="34s" />
          <Column items={testimonials.slice(3, 6)} duration="42s" className="hidden md:block" />
          <Column items={testimonials.slice(6, 9)} duration="38s" className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
