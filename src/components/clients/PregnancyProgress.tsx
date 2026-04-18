import * as React from "react";
import { differenceInDays, parseISO } from "date-fns";
import { formatDate } from "@/lib/format";
import type { Client } from "@/types";
import { cn } from "@/lib/utils";

export function PregnancyProgress({ client }: { client: Client }) {
  const isPostpartum = client.pregnancyWeeks === null;

  if (isPostpartum) {
    const weeks = client.postpartumWeeks ?? 0;
    const fill = Math.min((weeks / 12) * 100, 100);
    return (
      <div className="rounded-xl border border-cream-200 bg-cream-100/70 p-6">
        <div className="flex items-baseline justify-between flex-wrap gap-2">
          <div>
            <div className="text-[12px] uppercase tracking-[0.08em] text-ink-muted">
              Postpartum
            </div>
            <div className="font-display text-3xl text-moss-900 mt-1">
              Week {weeks}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[12px] uppercase tracking-[0.08em] text-ink-muted">
              Baby {client.babyName ?? "arrived"}
            </div>
            <div className="text-sm text-moss-900 mt-1">
              born {client.babyBornDate ? formatDate(client.babyBornDate) : "—"}
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="h-2 rounded-full bg-cream-200 overflow-hidden">
            <div
              className="h-full bg-moss-800 transition-all"
              style={{ width: `${fill}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-ink-muted mt-2">
            <span>Delivery</span>
            <span>12 weeks</span>
          </div>
        </div>
      </div>
    );
  }

  const weeks = client.pregnancyWeeks ?? 0;
  const fill = Math.min((weeks / 40) * 100, 100);
  const daysUntilDue = differenceInDays(parseISO(client.dueDate), new Date());

  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/70 p-6">
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <div>
          <div className="text-[12px] uppercase tracking-[0.08em] text-ink-muted">
            Pregnancy
          </div>
          <div className="font-display text-3xl text-moss-900 mt-1">
            Week {weeks}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[12px] uppercase tracking-[0.08em] text-ink-muted">
            Due date
          </div>
          <div className="text-sm text-moss-900 mt-1">
            {formatDate(client.dueDate, "MMM d, yyyy")}
            {daysUntilDue >= 0 ? (
              <span className="text-ink-muted ml-1">
                ({daysUntilDue} day{daysUntilDue === 1 ? "" : "s"})
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="mt-6">
        <div className="relative h-3 rounded-full bg-cream-200 overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-blush-300 transition-all"
            style={{ width: `${fill}%` }}
          />
          <span
            className={cn(
              "absolute top-1/2 -translate-y-1/2 -translate-x-1/2",
              "h-5 w-5 rounded-full bg-moss-800 border-[3px] border-cream-50",
            )}
            style={{ left: `${fill}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-ink-muted mt-2">
          <span>0</span>
          <span>12</span>
          <span>20</span>
          <span>28</span>
          <span>36</span>
          <span>40</span>
        </div>
      </div>
    </div>
  );
}
