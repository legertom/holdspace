"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:pointer-events-none focus-ring",
  {
    variants: {
      variant: {
        primary:
          "bg-moss-800 text-cream-50 hover:bg-moss-900 active:translate-y-px",
        secondary:
          "bg-transparent text-moss-800 border border-moss-800/80 hover:bg-moss-800/5",
        ghost:
          "bg-transparent text-moss-800 hover:bg-cream-200/60",
        accent:
          "bg-terra-500 text-cream-50 hover:bg-terra-600 active:translate-y-px shadow-[inset_0_-3px_0_0_rgba(0,0,0,0.08)]",
        soft:
          "bg-cream-200 text-moss-800 hover:bg-cream-300/80",
        danger:
          "bg-danger text-cream-50 hover:opacity-90",
        link:
          "text-moss-800 underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-8 px-3 text-[13px]",
        md: "h-10 px-4",
        lg: "h-11 px-5 text-[15px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(button({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
