"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/waste";

// A person's photo, or their initials when there is none or it fails to load.
// Size, shape and text size come from `className`.
export function Avatar({ src, name, className }: { src?: string | null; name?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-lime-500 to-lime-700 font-bold text-white",
        className
      )}
    >
      {src && !failed ? (
        // Google refuses photo requests that carry a referrer
        <img src={src} alt="" referrerPolicy="no-referrer" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  );
}
