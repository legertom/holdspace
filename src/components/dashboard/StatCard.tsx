import * as React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  accent?: "neutral" | "terra" | "moss";
  icon?: React.ReactNode;
}

export function StatCard({
  label,
  value,
  hint,
  accent = "neutral",
  icon,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-cream-200 bg-cream-100/70 p-6 relative overflow-hidden",
        accent === "terra" &&
          "bg-gradient-to-br from-blush-200/70 via-cream-100 to-cream-100",
      )}
    >
      <div className="flex items-start justify-between">
        <div className="text-[12px] uppercase tracking-[0.09em] text-ink-muted">
          {label}
        </div>
        {icon ? <div className="text-moss-700/70">{icon}</div> : null}
      </div>
      <div className="font-display text-[40px] leading-[1.05] mt-4 text-moss-900">
        {value}
      </div>
      {hint ? (
        <div className="text-[13px] text-ink-muted mt-2">{hint}</div>
      ) : null}
    </div>
  );
}
