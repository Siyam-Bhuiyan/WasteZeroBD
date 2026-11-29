"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import Header from "@/components/header";
import Sidebar from "@/components/Sidebar";
import { RouteProgress } from "@/components/app/RouteProgress";
import { ChatWidget } from "@/components/app/ChatWidget";
import { cn } from "@/lib/utils";

const SIDEBAR_KEY = "wz-sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Remember whether the desktop sidebar was collapsed
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(SIDEBAR_KEY) === "collapsed");
    } catch {}
  }, []);

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem(SIDEBAR_KEY, next ? "collapsed" : "open");
    } catch {}
  };

  // The phone menu closes after choosing a page
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      <RouteProgress />
      <Sidebar collapsed={collapsed} onToggle={toggle} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-300 ease-out",
          collapsed ? "lg:pl-[6.25rem]" : "lg:pl-[17.5rem]"
        )}
      >
        <Header onMenuClick={() => setMobileOpen(true)} totalEarnings={0} />
        <main className="page-enter mx-auto w-full max-w-[120rem] flex-1 px-4 pb-24 pt-1 sm:px-6 lg:px-[clamp(2.5rem,2.5vw,6rem)]">
          {children}
        </main>
      </div>
      <ChatWidget />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#fff",
            color: "#0F2018",
            borderRadius: "16px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: 500,
            boxShadow: "0 22px 44px -18px rgba(15,32,24,0.45)",
          },
          success: { iconTheme: { primary: "#418A2D", secondary: "#fff" } },
          error: { iconTheme: { primary: "#FB7185", secondary: "#fff" } },
        }}
      />
    </>
  );
}
