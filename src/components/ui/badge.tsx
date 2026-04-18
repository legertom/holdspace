import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badge = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-[0.01em] whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "bg-cream-200 text-moss-800",
        carrot: "bg-blush-200 text-moss-900",
        maven: "bg-[#E8D5C4] text-moss-900",
        progyny: "bg-[#DEE0C6] text-moss-900",
        oop: "bg-cream-200 text-ink-muted",
        ok: "bg-[#D4DDC5] text-moss-900",
        warn: "bg-[#EFDAB7] text-[#7E5A17]",
        danger: "bg-[#EECFCB] text-[#7A2F27]",
        submitted: "bg-[#D9D2EA] text-[#3A2B5A]",
        muted: "bg-cream-200/60 text-ink-muted",
        terra: "bg-terra-500 text-cream-50",
        outline: "border border-cream-200 text-ink-muted",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badge> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badge({ tone }), className)} {...props} />;
}
