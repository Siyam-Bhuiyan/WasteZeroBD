import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";

// Italic serif used for accent words in the landing headlines
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WasteZero Bangladesh · Report, collect and recycle waste",
  description:
    "Snap a photo of waste, let AI identify it, and earn points when it is collected. WasteZero connects citizens, collectors and recyclers across Bangladesh.",
  icons: { icon: "/icon.svg" },
};

// Scroll animations only hide content when JavaScript runs. If the page script
// never starts, the class is removed again so nothing stays hidden.
const enableAnimations = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__wzReveal)document.documentElement.classList.remove("js")},4000);`;

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`landing ${fontVariables} ${serif.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: enableAnimations }} />
      </head>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
