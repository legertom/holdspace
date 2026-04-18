"use client";

import * as React from "react";
import {
  CheckCircle2,
  FileCheck2,
  Clock,
  UserPlus,
  FileSignature,
  BadgeCheck,
  CalendarPlus,
} from "lucide-react";
import { formatRelative, formatCurrency } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { ActivityItem } from "@/types";

function IconFor({ kind }: { kind: ActivityItem["kind"] }) {
  const cls = "h-4 w-4";
  switch (kind) {
    case "package-generated":
      return <FileCheck2 className={cls} />;
    case "reimbursed":
      return <CheckCircle2 className={cls} />;
    case "service-logged":
      return <Clock className={cls} />;
    case "contract-signed":
      return <FileSignature className={cls} />;
    case "client-added":
      return <UserPlus className={cls} />;
    case "credential-uploaded":
      return <BadgeCheck className={cls} />;
    case "appointment-booked":
      return <CalendarPlus className={cls} />;
  }
}

export function ActivityFeed() {
  const { activity } = useStore();
  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/60">
      <div className="px-5 py-4 border-b border-cream-200">
        <div className="font-display text-lg text-moss-900">Activity</div>
        <div className="text-[12px] text-ink-muted">Recent events</div>
      </div>
      <ul className="divide-y divide-cream-200 max-h-[520px] overflow-y-auto scrollbar-thin">
        {activity.map((ev) => (
          <li key={ev.id} className="px-5 py-3.5">
            <div className="flex gap-3 items-start">
              <span className="mt-0.5 h-6 w-6 rounded-full bg-cream-50 border border-cream-200 flex items-center justify-center text-moss-700 shrink-0">
                <IconFor kind={ev.kind} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-moss-900">
                  {ev.text}
                  {ev.amount ? (
                    <span className="ml-1 text-moss-800 font-medium">
                      · {formatCurrency(ev.amount)}
                    </span>
                  ) : null}
                </div>
                <div className="text-[11px] text-ink-muted mt-0.5">
                  {formatRelative(ev.timestamp)}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
