"use client";

import * as React from "react";
import { Plus, ShieldCheck } from "lucide-react";
import { differenceInDays, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { credentials as seedCredentials } from "@/lib/mock";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function CredentialsPage() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
            Credentials
          </h1>
          <p className="text-ink-muted mt-1">
            Keep your certifications and liability current — documents pull from
            here automatically.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Add credential
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {seedCredentials.map((c) => {
          const daysToExp = differenceInDays(parseISO(c.expires), new Date());
          const expiringSoon = daysToExp < 90 && daysToExp > 0;
          const expired = daysToExp <= 0;
          return (
            <div
              key={c.id}
              className="rounded-xl border border-cream-200 bg-cream-100/60 p-5 flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-xl text-moss-900">
                    {c.body}
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    {c.type}
                  </div>
                </div>
                {c.verified ? (
                  <div className="h-8 w-8 rounded-full bg-moss-800 flex items-center justify-center text-cream-50">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                ) : null}
              </div>
              <div className="mt-5 space-y-2 text-[13px]">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted">Number</span>
                  <span className="text-moss-900 tabular-nums font-mono text-[12.5px]">
                    {c.number}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted">Expires</span>
                  <span
                    className={cn(
                      "tabular-nums",
                      expired
                        ? "text-[#A84040]"
                        : expiringSoon
                          ? "text-[#B8863A]"
                          : "text-moss-900",
                    )}
                  >
                    {formatDate(c.expires)}
                    {expiringSoon ? ` · ${daysToExp}d` : ""}
                  </span>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-cream-200">
                <div className="text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2">
                  Accepted by
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.acceptedBy.length === 0 ? (
                    <Badge tone="outline">Internal / liability only</Badge>
                  ) : (
                    c.acceptedBy.map((b) => <Badge key={b}>{b}</Badge>)
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Add credential</DialogTitle>
            <DialogDescription>
              Upload proof of certification or insurance. Documents will be
              available when you generate benefits packages.
            </DialogDescription>
          </DialogHeader>
          <form
            className="px-6 pb-2 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Credential added (demo)");
              setOpen(false);
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Issuing body</Label>
                <Input placeholder="e.g. DONA International" />
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select defaultValue="Certified Birth Doula">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Certified Birth Doula">
                      Certified Birth Doula
                    </SelectItem>
                    <SelectItem value="Certified Postpartum Doula">
                      Certified Postpartum Doula
                    </SelectItem>
                    <SelectItem value="Professional Liability Insurance">
                      Professional Liability Insurance
                    </SelectItem>
                    <SelectItem value="CPR / First Aid">
                      CPR / First Aid
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Credential number</Label>
                <Input placeholder="DB-XXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label>Expires</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Upload PDF</Label>
              <div className="rounded-lg border border-dashed border-cream-300 bg-cream-50 p-5 text-center text-[13px] text-ink-muted">
                <input type="file" accept=".pdf" className="hidden" id="cred-upload" />
                <label
                  htmlFor="cred-upload"
                  className="cursor-pointer text-moss-800 underline underline-offset-4"
                >
                  Click to upload
                </label>{" "}
                or drag a PDF here
              </div>
            </div>
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("Credential added (demo)");
                setOpen(false);
              }}
            >
              Save credential
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
