import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";

// Headings use Bricolage Grotesque, everything else Plus Jakarta Sans.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const fontVariables = `${display.variable} ${sans.variable}`;
