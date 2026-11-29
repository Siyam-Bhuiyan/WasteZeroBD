"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { BadgeCheck, Check, ClipboardList, CreditCard, Hourglass } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Answer questions", text: "Five short questions", icon: ClipboardList },
  { label: "Admin review", text: "Your answers are marked", icon: Hourglass },
  { label: "Pay & generate", text: "Tk 500 certificate fee", icon: CreditCard },
];

export default function CertificateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const current = pathname.startsWith("/user/certificate/questions")
    ? 0
    : pathname.startsWith("/user/certificate/status")
      ? 1
      : -1;

  return (
    <div>
      <PageHeader
        eyebrow="Eco certification"
        icon={BadgeCheck}
        title="Certification Process"
        description="Answer five questions about the environment. An admin reviews them, then you pay the fee and generate your certificate."
      />

      <ol className="mb-6 grid gap-3 sm:grid-cols-3">
        {steps.map(({ label, text, icon: Icon }, i) => {
          const done = current > i;
          const active = current === i;
          return (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 rounded-3xl p-4 transition",
                active ? "bg-white shadow-soft ring-2 ring-lime-500/30" : "bg-white/50 ring-1 ring-ink-900/[0.06]"
              )}
            >
              <span
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-2xl",
                  done ? "bg-lime-600 text-white" : active ? "bg-lime-600 text-white" : "bg-ink-50 text-ink-400"
                )}
              >
                {done ? <Check className="h-5 w-5" /> : <Icon className="h-[1.125rem] w-[1.125rem]" />}
              </span>
              <div className="min-w-0">
                <p className={cn("text-sm font-semibold", active || done ? "text-ink" : "text-ink-500")}>
                  <span className="mr-1 text-ink-400">{i + 1}.</span>
                  {label}
                </p>
                <p className="truncate text-xs text-ink-400">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      {children}
    </div>
  );
}
