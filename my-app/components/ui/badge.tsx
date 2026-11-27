import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold leading-none transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-lime-600 text-white",
        secondary: "border-transparent bg-ink-900/[0.06] text-ink-700",
        destructive: "border-transparent bg-rose-600 text-white",
        outline: "border-ink-900/10 text-ink-700",
        success: "border-transparent bg-lime-100 text-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
