import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const avatar = cva(
  "inline-flex items-center justify-center rounded-full bg-blush-200 text-moss-800 font-medium select-none",
  {
    variants: {
      size: {
        sm: "h-7 w-7 text-[11px]",
        md: "h-9 w-9 text-[13px]",
        lg: "h-12 w-12 text-[15px]",
        xl: "h-16 w-16 text-lg",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatar> {
  initials: string;
}

export function Avatar({ initials, className, size, ...props }: AvatarProps) {
  return (
    <span className={cn(avatar({ size }), className)} {...props}>
      {initials}
    </span>
  );
}
