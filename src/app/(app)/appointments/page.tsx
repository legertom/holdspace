"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Copy, MapPin } from "lucide-react";
import { toast } from "sonner";
import { appointments, doula } from "@/lib/mock";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

function groupByDay(items: typeof appointments) {
  const groups = new Map<string, typeof appointments>();
  for (const a of items) {
    const key = a.date;
    const prev = groups.get(key) ?? [];
    prev.push(a);
    groups.set(key, prev);
  }
  return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export default function AppointmentsPage() {
  const grouped = groupByDay(appointments);

  function copyLink() {
    const url = `https://holdspace.co/book/${doula.bookingSlug}`;
    navigator.clipboard?.writeText(url);
    toast.success("Link copied");
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8">
      <div className="space-y-8">
        <header className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
              Appointments
            </h1>
            <p className="text-ink-muted mt-1 tabular-nums">
              Week of {formatDate("2026-04-20", "MMMM d, yyyy")}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-cream-200">
            <button className="h-9 w-9 flex items-center justify-center text-moss-800 hover:bg-cream-200/60 rounded-l-lg transition">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="h-9 px-3 flex items-center border-x border-cream-200 text-sm text-moss-800">
              This week
            </div>
            <button className="h-9 w-9 flex items-center justify-center text-moss-800 hover:bg-cream-200/60 rounded-r-lg transition">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="space-y-6">
          {grouped.map(([day, items]) => (
            <div key={day}>
              <div className="flex items-baseline gap-3 mb-3">
                <div className="font-display text-xl text-moss-900">
                  {formatDate(day, "EEEE")}
                </div>
                <div className="text-[13px] text-ink-muted tabular-nums">
                  {formatDate(day, "MMM d")}
                </div>
              </div>
              <div className="rounded-xl border border-cream-200 bg-cream-100/60 divide-y divide-cream-200 overflow-hidden">
                {items.map((a) => (
                  <Link
                    key={a.id}
                    href={`/clients/${a.clientId}`}
                    className="px-5 py-4 flex items-center gap-4 hover:bg-cream-200/30"
                  >
                    <div className="w-[84px] tabular-nums text-moss-900 font-medium">
                      {a.time}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-moss-900 font-medium">
                        {a.type}
                      </div>
                      <div className="text-[12px] text-ink-muted flex items-center gap-3 mt-0.5">
                        <span>{a.clientName}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {a.location}
                        </span>
                      </div>
                    </div>
                    <div className="text-[12px] text-ink-muted">
                      {a.duration} min
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="rounded-xl border border-cream-200 bg-cream-100/60 p-5 h-fit sticky top-24 space-y-4">
        <div>
          <div className="font-display text-lg text-moss-900">Booking page</div>
          <p className="text-[13px] text-ink-muted mt-1">
            Share this with inquiries. Clients can request consults without
            email ping-pong.
          </p>
        </div>
        <div className="rounded-lg border border-cream-200 bg-cream-50 p-3 text-[13px]">
          <div className="text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Your link
          </div>
          <div className="font-mono text-moss-900 mt-1 break-all">
            holdspace.co/book/{doula.bookingSlug}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={copyLink}>
            <Copy className="h-3.5 w-3.5" /> Copy link
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/book/${doula.bookingSlug}`} target="_blank">
              Preview
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-cream-200">
          <Avatar initials={doula.initials} size="sm" />
          <div className="text-[12px] text-ink-muted">{doula.practice}</div>
        </div>
      </aside>
    </div>
  );
}
