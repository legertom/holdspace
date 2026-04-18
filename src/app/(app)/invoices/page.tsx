"use client";

import * as React from "react";
import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/format";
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
import type { Invoice } from "@/types";

const statusTone: Record<Invoice["status"], "ok" | "warn" | "muted" | "danger"> = {
  Paid: "ok",
  Sent: "warn",
  Draft: "muted",
  Overdue: "danger",
};

export default function InvoicesPage() {
  const { invoices, clients } = useStore();
  const [open, setOpen] = React.useState(false);

  const totals = {
    paid: invoices
      .filter((i) => i.status === "Paid")
      .reduce((s, i) => s + i.amount, 0),
    outstanding: invoices
      .filter((i) => i.status === "Sent" || i.status === "Overdue")
      .reduce((s, i) => s + i.amount, 0),
  };

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
            Invoices
          </h1>
          <p className="text-ink-muted mt-1 text-[13px]">
            <span className="tabular-nums text-moss-800 font-medium">
              {formatCurrency(totals.outstanding)}
            </span>{" "}
            outstanding ·{" "}
            <span className="tabular-nums text-moss-800 font-medium">
              {formatCurrency(totals.paid)}
            </span>{" "}
            paid
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> New invoice
        </Button>
      </header>

      <div className="rounded-xl border border-cream-200 bg-cream-100/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-[0.08em] text-ink-muted bg-cream-200/30">
                <th className="font-medium px-5 py-3">Invoice</th>
                <th className="font-medium px-3 py-3">Client</th>
                <th className="font-medium px-3 py-3 text-right">Amount</th>
                <th className="font-medium px-3 py-3">Status</th>
                <th className="font-medium px-3 py-3">Issued</th>
                <th className="font-medium px-3 py-3">Due</th>
                <th className="font-medium px-5 py-3 w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {invoices.map((i) => (
                <tr key={i.id} className="text-moss-900 hover:bg-cream-200/30">
                  <td className="px-5 py-3.5 font-mono text-[12.5px] tabular-nums">
                    {i.number}
                  </td>
                  <td className="px-3 py-3.5">{i.clientName}</td>
                  <td className="px-3 py-3.5 text-right tabular-nums font-medium">
                    {formatCurrency(i.amount)}
                  </td>
                  <td className="px-3 py-3.5">
                    <Badge tone={statusTone[i.status]}>{i.status}</Badge>
                  </td>
                  <td className="px-3 py-3.5 tabular-nums text-ink-muted">
                    {formatDate(i.date)}
                  </td>
                  <td className="px-3 py-3.5 tabular-nums text-ink-muted">
                    {formatDate(i.dueDate)}
                  </td>
                  <td className="px-5 py-3.5">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>New invoice</DialogTitle>
            <DialogDescription>
              Create an invoice from a flat package or hourly time.
            </DialogDescription>
          </DialogHeader>
          <form
            className="px-6 pb-2 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Invoice created (demo)");
              setOpen(false);
            }}
          >
            <div className="space-y-1.5">
              <Label>Client</Label>
              <Select defaultValue={clients[0]?.id}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Amount</Label>
                <Input type="number" step="0.01" placeholder="1600.00" />
              </div>
              <div className="space-y-1.5">
                <Label>Due date</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Memo</Label>
              <Textarea placeholder="e.g. Prenatal visits · 8 sessions" />
            </div>
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("Invoice created (demo)");
                setOpen(false);
              }}
            >
              Create invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
