"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BenefitBadge } from "@/components/clients/BenefitBadge";
import { ReimbursementStatusPill } from "@/components/benefits/ReimbursementStatusPill";
import { useStore } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/format";

export default function BenefitsPage() {
  const { clients } = useStore();

  const submittable = clients.filter(
    (c) => c.reimbursementStatus === "ready" || c.reimbursementStatus === "not-submitted",
  );
  const submitted = clients.filter((c) => c.reimbursementStatus === "submitted");
  const reimbursed = clients.filter((c) => c.reimbursementStatus === "reimbursed");

  const pendingTotal = submittable.reduce(
    (s, c) => s + (c.reimbursementAmount || c.packageValue),
    0,
  );
  const submittedTotal = submitted.reduce(
    (s, c) => s + (c.reimbursementAmount || c.packageValue),
    0,
  );
  const reimbursedTotal =
    reimbursed.reduce((s, c) => s + (c.reimbursementAmount || c.packageValue), 0) +
    15050;

  const relevant = clients.filter((c) => c.benefit !== "Out of pocket");

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
          Benefits
        </h1>
        <p className="text-ink-muted mt-1">
          Reimbursement tracker across all clients.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Total pending"
          value={formatCurrency(pendingTotal)}
          hint={`${submittable.length} package${submittable.length === 1 ? "" : "s"} to submit`}
        />
        <StatCard
          label="Total submitted"
          value={formatCurrency(submittedTotal)}
          hint={`${submitted.length} awaiting reimbursement`}
          accent="terra"
        />
        <StatCard
          label="Reimbursed YTD"
          value={formatCurrency(reimbursedTotal)}
          hint={`${reimbursed.length + 5} reimbursed this year`}
        />
      </div>

      <div className="rounded-xl border border-cream-200 bg-cream-100/60 overflow-hidden">
        <div className="hidden md:grid grid-cols-[1.8fr_1.3fr_1fr_1.2fr_1.2fr_auto] gap-4 px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-ink-muted bg-cream-200/30 border-b border-cream-200">
          <div>Client</div>
          <div>Benefit</div>
          <div className="text-right">Package value</div>
          <div>Status</div>
          <div>Last action</div>
          <div />
        </div>
        <ul className="divide-y divide-cream-200">
          {relevant.map((c) => (
            <li
              key={c.id}
              className="px-5 py-4 grid grid-cols-1 md:grid-cols-[1.8fr_1.3fr_1fr_1.2fr_1.2fr_auto] gap-4 items-center"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar initials={c.initials} />
                <div className="min-w-0">
                  <Link
                    href={`/clients/${c.id}`}
                    className="font-medium text-moss-900 hover:underline truncate block"
                  >
                    {c.name}
                  </Link>
                  <div className="text-[12px] text-ink-muted truncate">
                    {c.package}
                  </div>
                </div>
              </div>
              <div>
                <BenefitBadge
                  provider={c.benefit}
                  employer={c.benefitEmployer}
                />
              </div>
              <div className="tabular-nums text-moss-900 text-right font-medium">
                {formatCurrency(c.packageValue)}
              </div>
              <div>
                <ReimbursementStatusPill status={c.reimbursementStatus} />
              </div>
              <div className="text-[13px] text-ink-muted tabular-nums">
                {formatDate(c.lastContact)}
              </div>
              <div className="justify-self-end">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/clients/${c.id}`}>
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
