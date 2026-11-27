"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/app/Logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#impact", label: "Impact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Light pill once the page scrolls past the dark hero
  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-2 pl-2.5 pr-2 transition-[background-color,box-shadow] duration-500",
          solid
            ? "bg-white/85 shadow-lift ring-1 ring-ink-900/[0.06] backdrop-blur-xl"
            : "bg-white/[0.06] ring-1 ring-white/10 backdrop-blur-md"
        )}
      >
        <Link href="/landing" className="flex items-center gap-2.5 rounded-full" aria-label="WasteZero home">
          <LogoMark />
          <Wordmark light={!solid} className="hidden sm:flex" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  solid ? "text-ink-600 hover:bg-ink-900/5 hover:text-ink" : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/user"
            className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-lime-300 px-4 text-sm font-bold text-ink shadow-glow transition hover:bg-lime-200 active:scale-[0.98] sm:px-5"
          >
            Open app
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full transition md:hidden",
              solid ? "text-ink hover:bg-ink-900/5" : "text-white hover:bg-white/10"
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl animate-in fade-in-0 slide-in-from-top-2 rounded-3xl bg-white p-2 shadow-lift ring-1 ring-ink-900/[0.06] md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-[15px] font-semibold text-ink transition hover:bg-ink-50"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
