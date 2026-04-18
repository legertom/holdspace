"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { BenefitBadge } from "@/components/clients/BenefitBadge";
import { ReimbursementStatusPill } from "@/components/benefits/ReimbursementStatusPill";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import type { BenefitProvider } from "@/types";

type StatusFilter = "all" | "active" | "completed";
const statusLabel: Record<StatusFilter, string> = {
  all: "All",
  active: "Active",
  completed: "Completed",
};

export default function ClientsPage() {
  const { clients } = useStore();
  const [status, setStatus] = React.useState<StatusFilter>("all");
  const [benefit, setBenefit] = React.useState<string>("all");
  const [sort, setSort] = React.useState<string>("name");
  const [openAdd, setOpenAdd] = React.useState(false);

  const filtered = React.useMemo(() => {
    let list = clients.slice();
    if (status !== "all") list = list.filter((c) => c.status === status);
    if (benefit !== "all") list = list.filter((c) => c.benefit === benefit);
    list.sort((a, b) => {
      if (sort === "recent")
        return (b.lastContact || "").localeCompare(a.lastContact || "");
      if (sort === "value") return b.packageValue - a.packageValue;
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [clients, status, benefit, sort]);

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
            Clients
          </h1>
          <p className="text-ink-muted mt-1">
            {clients.length} people in your practice.
          </p>
        </div>
        <Button variant="primary" onClick={() => setOpenAdd(true)}>
          <Plus className="h-4 w-4" /> Add client
        </Button>
      </header>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="inline-flex rounded-lg border border-cream-200 bg-cream-100 p-1">
          {(["all", "active", "completed"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={cn(
                "px-3 py-1.5 text-[13px] rounded-md transition-colors",
                status === s
                  ? "bg-moss-800 text-cream-50"
                  : "text-moss-800 hover:bg-cream-200/60",
              )}
            >
              {statusLabel[s]}
            </button>
          ))}
        </div>
        <div className="w-[180px]">
          <Select value={benefit} onValueChange={setBenefit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All benefits</SelectItem>
              <SelectItem value="Carrot">Carrot</SelectItem>
              <SelectItem value="Maven">Maven</SelectItem>
              <SelectItem value="Progyny">Progyny</SelectItem>
              <SelectItem value="Out of pocket">Out of pocket</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-[180px]">
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Sort: Name</SelectItem>
              <SelectItem value="recent">Sort: Last contact</SelectItem>
              <SelectItem value="value">Sort: Package value</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-xl border border-cream-200 bg-cream-100/60 overflow-hidden">
        <div className="hidden md:grid grid-cols-[2fr_0.8fr_1fr_1.3fr_1.1fr_1.2fr_auto] gap-4 px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-ink-muted bg-cream-200/30 border-b border-cream-200">
          <div>Name</div>
          <div>Status</div>
          <div>Care type</div>
          <div>Benefit</div>
          <div>Next appointment</div>
          <div>Reimbursement</div>
          <div />
        </div>
        <ul className="divide-y divide-cream-200">
          {filtered.map((c) => (
            <li key={c.id}>
              <Link
                href={`/clients/${c.id}`}
                className="block group hover:bg-cream-200/30 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-[2fr_0.8fr_1fr_1.3fr_1.1fr_1.2fr_auto] gap-4 px-5 py-4 items-center">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar initials={c.initials} />
                    <div className="min-w-0">
                      <div className="font-medium text-moss-900 truncate">
                        {c.name}
                      </div>
                      <div className="text-[12px] text-ink-muted">
                        {c.pronouns} · {c.neighborhood}
                      </div>
                    </div>
                  </div>
                  <div className="text-[13px] text-moss-800 capitalize">
                    {c.status}
                  </div>
                  <div className="text-[13px] text-moss-800">{c.careType}</div>
                  <div>
                    <BenefitBadge
                      provider={c.benefit}
                      employer={c.benefitEmployer}
                    />
                  </div>
                  <div className="text-[13px] text-moss-800 tabular-nums">
                    {c.nextAppointment
                      ? `${formatDate(c.nextAppointment.date, "MMM d")} · ${c.nextAppointment.time}`
                      : "—"}
                  </div>
                  <div>
                    <ReimbursementStatusPill status={c.reimbursementStatus} />
                  </div>
                  <div className="justify-self-end text-ink-muted group-hover:text-moss-800 transition-colors">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Add client</DialogTitle>
            <DialogDescription>
              Capture the essentials. You can fill in benefit details later.
            </DialogDescription>
          </DialogHeader>
          <form
            className="px-6 pb-2 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Client added (demo)");
              setOpenAdd(false);
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Full name</Label>
                <Input placeholder="e.g. Hannah Wolff" />
              </div>
              <div className="space-y-1.5">
                <Label>Pronouns</Label>
                <Input placeholder="she/her" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" placeholder="client@email.com" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input placeholder="(555) 000-0000" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Due date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-1.5">
                <Label>Benefit</Label>
                <Select defaultValue="Out of pocket">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      [
                        "Carrot",
                        "Maven",
                        "Progyny",
                        "Out of pocket",
                      ] as BenefitProvider[]
                    ).map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea placeholder="How did they find you? What do they care about?" />
            </div>
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpenAdd(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("Client added (demo)");
                setOpenAdd(false);
              }}
            >
              Save client
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
