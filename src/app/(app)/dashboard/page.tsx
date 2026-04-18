"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Clock, TrendingUp, Users } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { UpcomingList } from "@/components/dashboard/UpcomingList";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { BenefitBadge } from "@/components/clients/BenefitBadge";
import { ReimbursementStatusPill } from "@/components/benefits/ReimbursementStatusPill";
import { appointments, doula } from "@/lib/mock";
import { useStore } from "@/lib/store";
import { formatCurrency, greeting } from "@/lib/format";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { clients } = useStore();

  const active = clients.filter((c) => c.status === "active");
  const pending = clients.filter(
    (c) =>
      c.reimbursementStatus === "ready" ||
      c.reimbursementStatus === "not-submitted",
  );
  const pendingAmount = pending.reduce(
    (s, c) => s + (c.reimbursementAmount || c.packageValue),
    0,
  );
  const reimbursedYTD = clients
    .filter((c) => c.reimbursementStatus === "reimbursed")
    .reduce((s, c) => s + (c.reimbursementAmount || c.packageValue), 0) + 15050;

  const attention = clients.filter(
    (c) =>
      (c.reimbursementStatus === "ready" ||
        c.reimbursementStatus === "not-submitted") &&
      c.status === "active",
  );

  const hi = greeting();

  return (
    <div className="space-y-10">
      <section>
        <div className="flex items-baseline justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-[44px] text-moss-900 tracking-[-0.015em]">
              {hi}, {doula.name.split(" ")[0]}.
            </h1>
            <p className="text-ink-muted mt-2 text-[15px] max-w-lg">
              You have {active.length} active clients and{" "}
              <span className="text-moss-800 font-medium">
                {formatCurrency(pendingAmount)}
              </span>{" "}
              in reimbursements ready to submit.
            </p>
          </div>
          <Avatar initials={doula.initials} size="lg" />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Active clients"
          value={String(active.length)}
          hint={`${clients.length} total in your practice`}
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          accent="terra"
          label="Reimbursements pending"
          value={formatCurrency(pendingAmount)}
          hint={`${pending.length} package${
            pending.length === 1 ? "" : "s"
          } awaiting submission`}
          icon={<Clock className="h-4 w-4" />}
        />
        <StatCard
          label="Reimbursed YTD"
          value={formatCurrency(reimbursedYTD)}
          hint="Across Carrot, Maven, Progyny"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6">
        <UpcomingList items={appointments} />
        <ActivityFeed />
      </section>

      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="font-display text-2xl text-moss-900">
              Clients needing attention
            </h2>
            <p className="text-[13px] text-ink-muted mt-1">
              Reimbursement packages ready to generate or submit.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-cream-200 bg-cream-100/60 overflow-hidden">
          <ul className="divide-y divide-cream-200">
            {attention.map((c) => (
              <li
                key={c.id}
                className="px-5 py-4 flex items-center gap-4 hover:bg-cream-200/30 transition-colors"
              >
                <Avatar initials={c.initials} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-medium text-moss-900">
                      {c.name}
                    </span>
                    <span className="text-[12px] text-ink-muted">
                      {c.pronouns}
                    </span>
                    <BenefitBadge
                      provider={c.benefit}
                      employer={c.benefitEmployer}
                    />
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    {c.package} · {formatCurrency(c.packageValue)}
                  </div>
                </div>
                <div className="hidden md:block">
                  <ReimbursementStatusPill status={c.reimbursementStatus} />
                </div>
                <Button asChild variant="secondary" size="sm">
                  <Link href={`/clients/${c.id}`}>
                    Prepare package
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </li>
            ))}
            {attention.length === 0 ? (
              <li className="px-5 py-10 text-center text-sm text-ink-muted">
                All caught up. Nothing needs your attention right now.
              </li>
            ) : null}
          </ul>
        </div>
      </section>
    </div>
  );
}
