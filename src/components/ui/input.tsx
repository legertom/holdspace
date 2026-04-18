import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-10 w-full rounded-lg border border-cream-200 bg-cream-50 px-3 text-sm text-espresso placeholder:text-ink-muted/70",
      "focus:border-moss-800 focus:outline-none focus:ring-0",
      "disabled:opacity-60 disabled:pointer-events-none",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-lg border border-cream-200 bg-cream-50 px-3 py-2 text-sm text-espresso placeholder:text-ink-muted/70",
      "focus:border-moss-800 focus:outline-none focus:ring-0",
      "min-h-[90px] resize-y",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
