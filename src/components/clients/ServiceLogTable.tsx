import * as React from "react";
import type { ServiceLog } from "@/types";
import { formatCurrency, formatDate, formatHours } from "@/lib/format";

export function ServiceLogTable({ logs }: { logs: ServiceLog[] }) {
  const totalHours = logs.reduce((s, l) => s + l.hours, 0);
  const totalAmount = logs.reduce((s, l) => s + l.hours * l.rate, 0);

  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/60 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.08em] text-ink-muted bg-cream-200/40">
              <th className="font-medium px-5 py-3">Date</th>
              <th className="font-medium px-3 py-3">Code</th>
              <th className="font-medium px-3 py-3">Type</th>
              <th className="font-medium px-3 py-3 text-right">Hours</th>
              <th className="font-medium px-3 py-3 text-right">Rate</th>
              <th className="font-medium px-5 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200">
            {logs.map((l) => (
              <tr key={l.id} className="text-moss-900 hover:bg-cream-200/30">
                <td className="px-5 py-3 whitespace-nowrap tabular-nums">
                  {formatDate(l.date)}
                </td>
                <td className="px-3 py-3 text-ink-muted tabular-nums">
                  {l.code}
                </td>
                <td className="px-3 py-3">{l.type}</td>
                <td className="px-3 py-3 text-right tabular-nums">
                  {formatHours(l.hours)}
                </td>
                <td className="px-3 py-3 text-right tabular-nums text-ink-muted">
                  {formatCurrency(l.rate)}/h
                </td>
                <td className="px-5 py-3 text-right tabular-nums font-medium">
                  {formatCurrency(l.hours * l.rate)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-cream-200/40">
              <td
                colSpan={3}
                className="px-5 py-3 text-[12px] uppercase tracking-[0.08em] text-ink-muted"
              >
                {logs.length} service{logs.length === 1 ? "" : "s"}
              </td>
              <td className="px-3 py-3 text-right tabular-nums font-medium text-moss-900">
                {formatHours(totalHours)}
              </td>
              <td />
              <td className="px-5 py-3 text-right tabular-nums font-display text-moss-900">
                {formatCurrency(totalAmount)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
