import * as React from "react";
import type { Client, ServiceLog, Doula } from "@/types";
import { formatCurrency, formatDate } from "@/lib/format";

interface SuperbillPreviewProps {
  client: Client;
  doula: Doula;
  logs: ServiceLog[];
  rangeStart: string;
  rangeEnd: string;
}

export function SuperbillPreview({
  client,
  doula,
  logs,
  rangeStart,
  rangeEnd,
}: SuperbillPreviewProps) {
  const subtotal = logs.reduce((s, l) => s + l.hours * l.rate, 0);

  return (
    <div className="paper rounded-lg p-8 text-[12.5px] text-espresso leading-relaxed">
      <div className="flex items-start justify-between border-b border-cream-200 pb-4">
        <div>
          <div className="font-display text-[22px] tracking-[0.12em] text-moss-900 uppercase">
            Superbill
          </div>
          <div className="text-[11px] text-ink-muted uppercase tracking-[0.1em] mt-1">
            Doula services rendered
          </div>
        </div>
        <div className="text-right text-[11px] text-ink-muted">
          <div className="uppercase tracking-[0.08em]">Service period</div>
          <div className="text-moss-900 font-medium mt-0.5 tabular-nums">
            {formatDate(rangeStart, "MMM d, yyyy")} —{" "}
            {formatDate(rangeEnd, "MMM d, yyyy")}
          </div>
          <div className="mt-2 uppercase tracking-[0.08em]">Issued</div>
          <div className="text-moss-900 font-medium mt-0.5 tabular-nums">
            {formatDate(new Date().toISOString(), "MMM d, yyyy")}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-6 pb-5 border-b border-cream-200">
        <div>
          <div className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Provider
          </div>
          <div className="mt-1.5 text-moss-900">
            <div className="font-medium">
              {doula.name}, {doula.credentials}
            </div>
            <div>{doula.practice}</div>
            <div>{doula.address}</div>
            <div className="text-ink-muted mt-1.5 text-[11px]">
              NPI (placeholder): {doula.npi} · Cert #{doula.licenseNumber}
            </div>
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Client
          </div>
          <div className="mt-1.5 text-moss-900">
            <div className="font-medium">
              {client.name}{" "}
              <span className="text-ink-muted font-normal">
                ({client.pronouns})
              </span>
            </div>
            <div className="text-ink-muted text-[11px]">
              DOB (placeholder): 01/--/----
            </div>
            <div>{client.neighborhood}, Brooklyn NY</div>
            <div className="mt-1.5 text-[11px]">
              Benefit: {client.benefit}
              {client.benefitEmployer ? ` (${client.benefitEmployer})` : ""}
            </div>
          </div>
        </div>
      </div>

      <table className="w-full mt-5 text-[11.5px]">
        <thead>
          <tr className="text-[10px] uppercase tracking-[0.08em] text-ink-muted">
            <th className="text-left font-medium py-2">Date</th>
            <th className="text-left font-medium py-2">Code</th>
            <th className="text-left font-medium py-2">Description</th>
            <th className="text-right font-medium py-2">Hours</th>
            <th className="text-right font-medium py-2">Rate</th>
            <th className="text-right font-medium py-2">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cream-200 text-moss-900">
          {logs.map((l) => (
            <tr key={l.id}>
              <td className="py-2 tabular-nums whitespace-nowrap">
                {formatDate(l.date, "MM/dd/yyyy")}
              </td>
              <td className="py-2 text-ink-muted">{l.code}</td>
              <td className="py-2">{l.type}</td>
              <td className="py-2 text-right tabular-nums">{l.hours}</td>
              <td className="py-2 text-right tabular-nums">
                {formatCurrency(l.rate)}
              </td>
              <td className="py-2 text-right tabular-nums">
                {formatCurrency(l.hours * l.rate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-3 pt-3 border-t border-moss-900/20">
        <div className="flex justify-end text-[11.5px] text-moss-900">
          <div className="w-56 space-y-1">
            <div className="flex justify-between">
              <span className="text-ink-muted">Subtotal</span>
              <span className="tabular-nums">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[13px] pt-2 border-t border-cream-200">
              <span className="font-medium">Total due</span>
              <span className="tabular-nums font-display text-[16px]">
                {formatCurrency(subtotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-10 text-[11px]">
        <div>
          <div className="border-b border-moss-900/40 h-6" />
          <div className="mt-1.5 text-moss-900">
            {doula.name}, {doula.credentials}
          </div>
          <div className="text-ink-muted">Provider signature</div>
        </div>
        <div>
          <div className="border-b border-moss-900/40 h-6" />
          <div className="mt-1.5 text-moss-900 tabular-nums">
            {formatDate(new Date().toISOString(), "MMMM d, yyyy")}
          </div>
          <div className="text-ink-muted">Date</div>
        </div>
      </div>
    </div>
  );
}
