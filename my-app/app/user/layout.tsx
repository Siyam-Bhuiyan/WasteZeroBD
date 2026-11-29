import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import AppShell from "@/components/app/AppShell";

export const metadata: Metadata = {
  title: { default: "WasteZero Bangladesh", template: "%s · WasteZero" },
  description: "Report waste, help collect it, earn points and trade recyclables across Bangladesh.",
  // Served from /public: an icon file inside /app would go through the SVG-to-component loader
  icons: { icon: "/icon.svg" },
};

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`app ${fontVariables}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
