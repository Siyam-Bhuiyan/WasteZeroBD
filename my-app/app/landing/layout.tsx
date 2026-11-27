"use client";

import { usePathname } from "next/navigation";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const hiddenRoutes = ["/landing"];
    const pathname = usePathname();
    const [navOpen, setNavOpen] = useState(true);
    const shouldShowHeaderAndNavbar = !hiddenRoutes.includes(pathname);

    return (
        <html lang="en">
            <body className={`${inter.className} m-0 p-0`}>
            {shouldShowHeaderAndNavbar ? (
                <div className="min-h-screen bg-gray-50 flex flex-col z-50">
                    {/* Header */}
                    <Header
                        onMenuClick={() => setNavOpen((open) => !open)}
                        totalEarnings={0}
                    />

                    {/* Navbar */}
                    <Navbar open={navOpen} />

                    <div className="flex flex-1">
                        <main className="flex-1 m-0 p-0 transition-all duration-300">
                            {children}
                        </main>
                    </div>
                </div>
            ) : (
                <div className="flex flex-1">
                    <main className="flex-1 m-0 p-0 transition-all duration-300">
                        {children}
                    </main>
                </div>
            )}
            <Toaster />
        </body>
    </html>
  );
}