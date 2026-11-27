"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Thin bar at the top of the window while a link's page is loading.
export function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      setState("loading");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    setState((s) => (s === "loading" ? "done" : s));
    const t = setTimeout(() => setState("idle"), 450);
    return () => clearTimeout(t);
  }, [pathname]);

  if (state === "idle") return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div
        className={
          state === "loading"
            ? "h-full origin-left animate-progress bg-gradient-to-r from-lime-300 via-lime-400 to-ink-600"
            : "h-full origin-left scale-x-100 bg-gradient-to-r from-lime-300 via-lime-400 to-ink-600 opacity-0 transition-opacity duration-500"
        }
      />
    </div>
  );
}
