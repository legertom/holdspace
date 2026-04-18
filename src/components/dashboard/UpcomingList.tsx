"use client";

import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Appointment } from "@/types";
import { clients } from "@/lib/mock";
import { cn } from "@/lib/utils";

const clientAccent: Record<string, string> = {
  c1: "bg-blush-300",
  c2: "bg-moss-800",
  c3: "bg-[#A7B893]",
  c4: "bg-terra-500",
};

export function UpcomingList({ items }: { items: Appointment[] }) {
  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/60">
      <div className="px-5 py-4 flex items-center justify-between border-b border-cream-200">
        <div>
          <div className="font-display text-lg text-moss-900">This week</div>
          <div className="text-[12px] text-ink-muted">
            {items.length} upcoming appointment{items.length === 1 ? "" : "s"}
          </div>
        </div>
        <Link
          href="/appointments"
          className="text-[13px] text-moss-800 hover:underline"
        >
          View all
        </Link>
      </div>
      <ul className="divide-y divide-cream-200">
        {items.map((a) => {
          const client = clients.find((c) => c.id === a.clientId);
          return (
            <li key={a.id}>
              <Link
                href={`/clients/${a.clientId}`}
                className="flex items-stretch gap-0 hover:bg-cream-200/40 transition-colors"
              >
                <div
                  className={cn(
                    "w-1",
                    clientAccent[a.clientId] ?? "bg-cream-300",
                  )}
                />
                <div className="flex-1 px-4 py-3 flex items-center gap-4">
                  <div className="w-[90px] shrink-0">
                    <div className="text-sm text-moss-900 font-medium">
                      {formatDate(a.date, "EEE")}
                    </div>
                    <div className="text-[12px] text-ink-muted">
                      {formatDate(a.date, "MMM d")}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-moss-900 font-medium truncate">
                      {a.type}
                    </div>
                    <div className="text-[12px] text-ink-muted truncate">
                      {client?.name} · {a.location}
                    </div>
                  </div>
                  <div className="text-[13px] text-moss-800 tabular-nums shrink-0">
                    {a.time}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
