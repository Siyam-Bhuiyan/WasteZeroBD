"use client";

import { useEffect, useState } from "react";

// The photo from the sign-in provider (for example Google). It is kept in this browser only.
const KEY = "userImage";
const CHANGED = "wastezero:profile-image";

export function saveProfileImage(url?: string | null) {
  if (url) localStorage.setItem(KEY, url);
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGED));
}

export function useProfileImage() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setSrc(localStorage.getItem(KEY));
    read();
    window.addEventListener(CHANGED, read);
    return () => window.removeEventListener(CHANGED, read);
  }, []);

  return src;
}
