"use client";

import * as React from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import {
  MessageSquareOff,
  ClipboardPlus,
  FileText,
  Download,
  MoreHorizontal,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BenefitBadge } from "@/components/clients/BenefitBadge";
import { PregnancyProgress } from "@/components/clients/PregnancyProgress";
import { ServiceLogTable } from "@/components/clients/ServiceLogTable";
import { ReimbursementStatusPill } from "@/components/benefits/ReimbursementStatusPill";
import { CarrotPackageModal } from "@/components/benefits/CarrotPackageModal";
import { useStore } from "@/lib/store";
import { credentials, doula, serviceLogs } from "@/lib/mock";
import { formatCurrency, formatDate, formatHours } from "@/lib/format";
import { Input, Textarea } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import type { ReimbursementStatus } from "@/types";
import { cn } from "@/lib/utils";

const STEPS: Array<{
  key: Exclude<ReimbursementStatus, null>;
  label: string;
}> = [
  { key: "not-submitted", label: "Draft" },
  { key: "ready", label: "Ready" },
  { key: "submitted", label: "Submitted" },
  { key: "reimbursed", label: "Reimbursed" },
];

export default function ClientDetailPage() {
  const params = useParams<{ clientId: string }>();
  const { clients, updateClientNotes, documents, updateReimbursementStatus } =
    useStore();
  const client = clients.find((c) => c.id === params.clientId);

  const [notes, setNotes] = React.useState(client?.notes ?? "");
  const [lastClientId, setLastClientId] = React.useState(client?.id ?? null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [logDialog, setLogDialog] = React.useState(false);

  if (client && client.id !== lastClientId) {
    setLastClientId(client.id);
    setNotes(client.notes);
  }

  if (!client) return notFound();

  const logs = serviceLogs.filter((l) => l.clientId === client.id);
  const totalAmount = logs.reduce((s, l) => s + l.hours * l.rate, 0);
  const clientDocs = documents.filter((d) => d.clientId === client.id);

  const variant: "carrot" | "maven" =
    client.benefit === "Maven" ? "maven" : "carrot";
  const showGenerateButton =
    client.benefit === "Carrot" || client.benefit === "Maven";

  const currentStepIndex = (() => {
    if (!client.reimbursementStatus) return -1;
    const idx = STEPS.findIndex((s) => s.key === client.reimbursementStatus);
    return idx;
  })();

  return (
    <div className="space-y-8">
      <nav className="text-[13px] text-ink-muted">
        <Link href="/clients" className="hover:text-moss-800">
          ← Back to clients
        </Link>
      </nav>

      <header className="flex items-start gap-5 flex-wrap">
        <Avatar initials={client.initials} size="xl" />
        <div className="flex-1 min-w-[240px]">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="font-display text-4xl text-moss-900 tracking-[-0.01em]">
              {client.name}
            </h1>
            <span className="text-ink-muted text-sm">({client.pronouns})</span>
          </div>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            {client.tags.map((t) => (
              <Badge key={t} tone="neutral">
                {t}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Button variant="secondary" disabled>
                  <MessageSquareOff className="h-4 w-4" /> Message
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>
              Use your HIPAA messaging tool
            </TooltipContent>
          </Tooltip>
          <Button variant="secondary" onClick={() => setLogDialog(true)}>
            <ClipboardPlus className="h-4 w-4" /> Log service
          </Button>
          {showGenerateButton ? (
            <Button variant="accent" onClick={() => setModalOpen(true)}>
              <Sparkles className="h-4 w-4" />
              {variant === "carrot"
                ? "Generate Carrot package"
                : "Generate Maven invoice"}
            </Button>
          ) : (
            <Button variant="secondary" disabled>
              No benefit connected
            </Button>
          )}
        </div>
      </header>

      <PregnancyProgress client={client} />

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6">
            <div className="space-y-6">
              <Section title="Contact">
                <Field label="Email" value={client.email} />
                <Field label="Phone" value={client.phone} />
                <Field label="Neighborhood" value={client.neighborhood} />
              </Section>
              <Section title="Care details">
                <Field label="Care type" value={client.careType} />
                <Field label="Package" value={client.package} />
                <Field
                  label="Package value"
                  value={formatCurrency(client.packageValue)}
                />
                <Field
                  label="Hours logged"
                  value={formatHours(client.hoursLogged)}
                />
              </Section>
              <Section title="Benefit">
                <div className="flex items-center gap-3 flex-wrap">
                  <BenefitBadge
                    provider={client.benefit}
                    employer={client.benefitEmployer}
                  />
                  <ReimbursementStatusPill
                    status={client.reimbursementStatus}
                  />
                </div>
                {client.reimbursementAmount ? (
                  <div className="text-[13px] text-ink-muted mt-3">
                    Reimbursement expected:{" "}
                    <span className="text-moss-900 tabular-nums font-medium">
                      {formatCurrency(client.reimbursementAmount)}
                    </span>
                  </div>
                ) : null}
              </Section>
            </div>
            <div className="space-y-6">
              <Section title="Next appointment">
                {client.nextAppointment ? (
                  <div>
                    <div className="font-display text-2xl text-moss-900">
                      {formatDate(client.nextAppointment.date, "EEEE")}
                    </div>
                    <div className="text-ink-muted text-[13px] tabular-nums">
                      {formatDate(client.nextAppointment.date, "MMM d, yyyy")} ·{" "}
                      {client.nextAppointment.time}
                    </div>
                    <div className="mt-3 text-sm text-moss-900">
                      {client.nextAppointment.type}
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-ink-muted">
                    No upcoming appointments.
                  </div>
                )}
              </Section>
              <Section title="Last contact">
                <div className="text-sm text-moss-900">
                  {formatDate(client.lastContact, "MMMM d, yyyy")}
                </div>
                <div className="text-[12px] text-ink-muted mt-1">
                  Joined {formatDate(client.joinedDate, "MMM yyyy")}
                </div>
              </Section>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="services">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <h3 className="font-display text-xl text-moss-900">
                Service log
              </h3>
              <p className="text-[13px] text-ink-muted">
                {logs.length} entr{logs.length === 1 ? "y" : "ies"} ·{" "}
                {formatCurrency(totalAmount)} total
              </p>
            </div>
            <Button variant="secondary" onClick={() => setLogDialog(true)}>
              <ClipboardPlus className="h-4 w-4" /> Log service
            </Button>
          </div>
          <ServiceLogTable logs={logs} />
        </TabsContent>

        <TabsContent value="documents">
          <div className="rounded-xl border border-cream-200 bg-cream-100/60 divide-y divide-cream-200">
            {[
              { name: "Service agreement", date: client.joinedDate, sample: true },
              { name: "Intake form", date: client.joinedDate, sample: true },
              ...clientDocs.map((d) => ({
                name: d.title,
                date: d.createdAt,
                sample: false,
              })),
            ].map((doc, i) => (
              <div
                key={i}
                className="px-5 py-4 flex items-center gap-3 hover:bg-cream-200/30"
              >
                <FileText className="h-5 w-5 text-moss-700" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-moss-900 font-medium">
                    {doc.name}
                  </div>
                  <div className="text-[12px] text-ink-muted tabular-nums">
                    {formatDate(doc.date, "MMM d, yyyy")}
                  </div>
                </div>
                {!doc.sample ? (
                  <Badge tone="ok">
                    <CheckCircle2 className="h-3 w-3" /> Generated
                  </Badge>
                ) : null}
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="benefits">
          <div className="space-y-6">
            <div className="rounded-xl border border-cream-200 bg-cream-100/60 p-6">
              <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
                <div>
                  <h3 className="font-display text-xl text-moss-900">
                    Reimbursement status
                  </h3>
                  <p className="text-[13px] text-ink-muted mt-1">
                    {client.benefit === "Out of pocket"
                      ? "Self-pay — no reimbursement flow."
                      : `${client.benefit} via ${client.benefitEmployer ?? "employer plan"}.`}
                  </p>
                </div>
                <ReimbursementStatusPill status={client.reimbursementStatus} />
              </div>
              <ol className="grid grid-cols-4 gap-2">
                {STEPS.map((s, i) => {
                  const reached =
                    currentStepIndex >= i ||
                    (s.key === "not-submitted" &&
                      client.reimbursementStatus !== null);
                  const active = i === currentStepIndex;
                  return (
                    <li key={s.key} className="relative">
                      <div
                        className={cn(
                          "h-1.5 rounded-full",
                          reached ? "bg-moss-800" : "bg-cream-200",
                        )}
                      />
                      <div
                        className={cn(
                          "text-[12px] mt-2",
                          active
                            ? "text-moss-900 font-medium"
                            : "text-ink-muted",
                        )}
                      >
                        {s.label}
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-5 flex gap-2 flex-wrap">
                {client.reimbursementStatus === "ready" && (
                  <Button variant="accent" onClick={() => setModalOpen(true)}>
                    <Sparkles className="h-4 w-4" /> Generate package
                  </Button>
                )}
                {client.reimbursementStatus === "submitted" && (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      updateReimbursementStatus(client.id, "reimbursed");
                      toast.success(
                        `Marked reimbursed · ${formatCurrency(client.reimbursementAmount)}`,
                      );
                    }}
                  >
                    Mark reimbursed
                  </Button>
                )}
                {client.reimbursementStatus === "not-submitted" && (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      updateReimbursementStatus(client.id, "ready");
                      toast.success("Marked ready to submit");
                    }}
                  >
                    Mark ready
                  </Button>
                )}
                <Button
                  variant="ghost"
                  onClick={() => {
                    toast("Reimbursement reminder scheduled");
                  }}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {clientDocs.length > 0 ? (
              <div className="rounded-xl border border-cream-200 bg-cream-100/60">
                <div className="px-5 py-4 border-b border-cream-200">
                  <div className="font-display text-lg text-moss-900">
                    Generated packages
                  </div>
                </div>
                <ul className="divide-y divide-cream-200">
                  {clientDocs.map((d) => (
                    <li
                      key={d.id}
                      className="px-5 py-3 flex items-center gap-3"
                    >
                      <FileText className="h-4 w-4 text-moss-700" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-moss-900">{d.title}</div>
                        <div className="text-[12px] text-ink-muted">
                          {formatDate(d.createdAt, "MMM d, yyyy 'at' h:mm a")}
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-3.5 w-3.5" /> Download
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </TabsContent>

        <TabsContent value="notes">
          <div className="rounded-xl border border-cream-200 bg-cream-100/60 p-5">
            <div className="flex items-center justify-between mb-3">
              <Label>Private notes</Label>
              <span className="text-[12px] text-ink-muted">Only you see this</span>
            </div>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[220px] bg-cream-50"
            />
            <div className="mt-3 flex justify-end">
              <Button
                variant="secondary"
                onClick={() => {
                  updateClientNotes(client.id, notes);
                  toast.success("Notes saved");
                }}
              >
                Save notes
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {showGenerateButton ? (
        <CarrotPackageModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          variant={variant}
          client={client}
          doula={doula}
          logs={logs}
          credentials={credentials}
        />
      ) : null}

      <Dialog open={logDialog} onOpenChange={setLogDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Log service for {client.name.split(" ")[0]}</DialogTitle>
            <DialogDescription>
              These hours will appear on {client.name.split(" ")[0]}&apos;s service log
              and available benefit documents.
            </DialogDescription>
          </DialogHeader>
          <form
            className="px-6 pb-2 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Service logged (demo)");
              setLogDialog(false);
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Date</Label>
                <Input
                  type="date"
                  defaultValue={new Date().toISOString().slice(0, 10)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Hours</Label>
                <Input type="number" step="0.25" defaultValue="2" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Input defaultValue="Prenatal visit" />
            </div>
            <div className="space-y-1.5">
              <Label>Internal notes</Label>
              <Textarea placeholder="What did you cover? Anything to flag for next session?" />
            </div>
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setLogDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success("Service logged (demo)");
                setLogDialog(false);
              }}
            >
              Log service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/60 p-5">
      <div className="text-[11px] uppercase tracking-[0.1em] text-ink-muted mb-3">
        {title}
      </div>
      <div className="space-y-2 text-sm">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-ink-muted text-[13px]">{label}</span>
      <span className="text-moss-900 text-[13px] text-right">{value}</span>
    </div>
  );
}
