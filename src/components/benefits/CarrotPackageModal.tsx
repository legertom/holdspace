"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Loader2,
  Download,
  Mail,
  FileCheck2,
  Pencil,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SuperbillPreview } from "./SuperbillPreview";
import { AttestationPreview } from "./AttestationPreview";
import { MavenInvoicePreview } from "./MavenInvoicePreview";
import type { Client, Credential, ServiceLog, Doula } from "@/types";
import { formatCurrency, formatDate, formatHours } from "@/lib/format";
import { useStore } from "@/lib/store";

type Variant = "carrot" | "maven";
type Step = "configure" | "generating" | "preview";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  variant: Variant;
  client: Client;
  doula: Doula;
  logs: ServiceLog[];
  credentials: Credential[];
}

const GEN_STAGES_CARROT = [
  "Pulling service log",
  "Verifying credentials",
  "Preparing Carrot attestation",
];
const GEN_STAGES_MAVEN = [
  "Pulling service log",
  "Formatting Maven invoice",
  "Validating submission",
];

export function CarrotPackageModal(props: Props) {
  const { open, onOpenChange } = props;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open ? <ModalBody {...props} /> : null}
    </Dialog>
  );
}

function ModalBody({
  onOpenChange,
  variant,
  client,
  doula,
  logs,
  credentials,
}: Props) {
  const store = useStore();
  const birthCredentials = credentials.filter(
    (c) => c.type.includes("Birth") || c.type.includes("Postpartum"),
  );

  const [step, setStep] = React.useState<Step>("configure");
  const [selectedCred, setSelectedCred] = React.useState<string>(
    birthCredentials[0]?.id ?? credentials[0]?.id,
  );
  const [rangeStart, setRangeStart] = React.useState<string>(
    logs[0]?.date ?? "2025-12-03",
  );
  const [rangeEnd, setRangeEnd] = React.useState<string>(
    logs[logs.length - 1]?.date ?? new Date().toISOString().slice(0, 10),
  );
  const [included, setIncluded] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(logs.map((l) => [l.id, true])),
  );
  const [notes, setNotes] = React.useState("");
  const [genStage, setGenStage] = React.useState(0);
  const [invoiceNumber] = React.useState(
    () =>
      `HS-MVN-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`,
  );

  const stages = variant === "carrot" ? GEN_STAGES_CARROT : GEN_STAGES_MAVEN;

  const inRange = logs.filter(
    (l) => l.date >= rangeStart && l.date <= rangeEnd,
  );
  const effective = inRange.filter((l) => included[l.id] !== false);
  const totalHours = effective.reduce((s, l) => s + l.hours, 0);
  const totalAmount = effective.reduce((s, l) => s + l.hours * l.rate, 0);

  const credential = credentials.find((c) => c.id === selectedCred) ?? credentials[0];

  async function runGenerate() {
    setStep("generating");
    for (let i = 0; i <= stages.length; i++) {
      setGenStage(i);
      await new Promise((r) => setTimeout(r, i === 0 ? 100 : 750));
    }
    setStep("preview");
  }

  function handleDownload() {
    toast.success(`${variant === "carrot" ? "Carrot package" : "Maven invoice"} downloaded`);
  }
  function handleSend() {
    toast.success(`Sent to ${client.email}`);
  }
  function handleMarkSubmitted() {
    store.updateReimbursementStatus(client.id, "submitted");
    store.addDocument({
      clientId: client.id,
      type: variant,
      title:
        variant === "carrot"
          ? `Carrot Package — ${formatDate(new Date().toISOString())}`
          : `Maven Invoice — ${formatDate(new Date().toISOString())}`,
    });
    store.addActivity({
      kind: "package-generated",
      text: `${variant === "carrot" ? "Carrot package" : "Maven invoice"} submitted for ${client.name}`,
      clientId: client.id,
    });
    toast.success("Marked as submitted");
    onOpenChange(false);
  }

  const title =
    variant === "carrot"
      ? `Generate Carrot package for ${client.name}`
      : `Generate Maven invoice for ${client.name}`;
  const desc =
    variant === "carrot"
      ? "We'll create a superbill and a Carrot-compatible attestation using your credentials and her service log."
      : "We'll format a Maven-compatible invoice from the selected service entries.";

  return (
    <>
      <DialogContent
        size={step === "preview" ? "xl" : "lg"}
        className="max-h-[92vh] overflow-hidden flex flex-col p-0"
      >
        <AnimatePresence mode="wait">
          {step === "configure" && (
            <motion.div
              key="configure"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col overflow-hidden"
            >
              <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{desc}</DialogDescription>
              </DialogHeader>

              <div className="px-6 pt-6 pb-4 space-y-5 overflow-y-auto scrollbar-thin">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Service period — start</Label>
                    <Input
                      type="date"
                      value={rangeStart}
                      onChange={(e) => setRangeStart(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Service period — end</Label>
                    <Input
                      type="date"
                      value={rangeEnd}
                      onChange={(e) => setRangeEnd(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Included services ({inRange.length})</Label>
                  <div className="rounded-lg border border-cream-200 divide-y divide-cream-200 max-h-[260px] overflow-y-auto scrollbar-thin">
                    {inRange.map((l) => (
                      <label
                        key={l.id}
                        className="flex items-center gap-3 px-3 py-2.5 hover:bg-cream-200/30 cursor-pointer"
                      >
                        <Checkbox
                          checked={included[l.id] !== false}
                          onCheckedChange={(v) =>
                            setIncluded((prev) => ({
                              ...prev,
                              [l.id]: v === true,
                            }))
                          }
                        />
                        <div className="flex-1 min-w-0 grid grid-cols-[80px_1fr_60px_80px] gap-3 items-center text-[13px]">
                          <span className="tabular-nums text-ink-muted">
                            {formatDate(l.date, "MMM d")}
                          </span>
                          <span className="text-moss-900 truncate">
                            {l.type}
                          </span>
                          <span className="tabular-nums text-ink-muted text-right">
                            {formatHours(l.hours)}
                          </span>
                          <span className="tabular-nums text-moss-900 text-right font-medium">
                            {formatCurrency(l.hours * l.rate)}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {variant === "carrot" ? (
                  <div className="space-y-1.5">
                    <Label>Credential to attest</Label>
                    <Select value={selectedCred} onValueChange={setSelectedCred}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {birthCredentials.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.type} — #{c.number}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <Label>Internal notes (optional)</Label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Notes for your records — not sent to the benefits provider."
                  />
                </div>
              </div>

              <div className="border-t border-cream-200 bg-cream-100/60 px-6 py-3.5 flex items-center justify-between flex-wrap gap-3 text-[13px] text-moss-800">
                <div className="tabular-nums">
                  <span className="text-ink-muted">Summary</span>{" "}
                  <span className="font-medium text-moss-900">
                    {effective.length} services · {formatHours(totalHours)} ·{" "}
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => onOpenChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="accent"
                    onClick={runGenerate}
                    disabled={effective.length === 0}
                  >
                    Generate {variant === "carrot" ? "package" : "invoice"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {step === "generating" && (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-8 py-16"
            >
              <div className="max-w-md mx-auto text-center space-y-8">
                <div>
                  <div className="font-display text-2xl text-moss-900">
                    Preparing {variant === "carrot" ? "your Carrot package" : "your Maven invoice"}
                  </div>
                  <div className="text-[13px] text-ink-muted mt-1">
                    This would take 30 minutes by hand.
                  </div>
                </div>
                <ul className="space-y-3 text-left">
                  {stages.map((stage, i) => {
                    const state =
                      i < genStage ? "done" : i === genStage ? "active" : "idle";
                    return (
                      <li
                        key={stage}
                        className="flex items-center gap-3 rounded-lg border border-cream-200 px-4 py-3 bg-cream-50"
                      >
                        <motion.span
                          className="flex h-6 w-6 items-center justify-center rounded-full"
                          animate={{
                            backgroundColor:
                              state === "done"
                                ? "#2C3A29"
                                : state === "active"
                                  ? "#EBE3D3"
                                  : "#F5EFE4",
                          }}
                        >
                          {state === "done" ? (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <CheckCircle2 className="h-4 w-4 text-cream-50" />
                            </motion.span>
                          ) : state === "active" ? (
                            <Loader2 className="h-4 w-4 animate-spin text-moss-800" />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-cream-300" />
                          )}
                        </motion.span>
                        <span
                          className={
                            state === "idle"
                              ? "text-ink-muted"
                              : "text-moss-900"
                          }
                        >
                          {stage}
                          {state === "active" ? "…" : ""}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          )}

          {step === "preview" && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col overflow-hidden"
            >
              <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <DialogTitle>
                    {variant === "carrot"
                      ? "Carrot package ready"
                      : "Maven invoice ready"}
                  </DialogTitle>
                  <DialogDescription className="mt-1">
                    Preview what your client and{" "}
                    {variant === "carrot" ? "Carrot" : "Maven"} will see. Edit or
                    submit from here.
                  </DialogDescription>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button variant="ghost" size="sm" onClick={() => setStep("configure")}>
                    <Pencil className="h-3.5 w-3.5" /> Back to edit
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleDownload}>
                    <Download className="h-3.5 w-3.5" /> Download PDF
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleSend}>
                    <Mail className="h-3.5 w-3.5" /> Send to {client.name.split(" ")[0]}
                  </Button>
                  <Button variant="accent" size="sm" onClick={handleMarkSubmitted}>
                    <FileCheck2 className="h-3.5 w-3.5" /> Mark as submitted
                  </Button>
                </div>
              </div>
              <div className="overflow-y-auto scrollbar-thin px-6 pb-6">
                {variant === "carrot" ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <SuperbillPreview
                      client={client}
                      doula={doula}
                      logs={effective}
                      rangeStart={rangeStart}
                      rangeEnd={rangeEnd}
                    />
                    <AttestationPreview
                      client={client}
                      doula={doula}
                      logs={effective}
                      credential={credential}
                      rangeStart={rangeStart}
                      rangeEnd={rangeEnd}
                    />
                  </div>
                ) : (
                  <div className="max-w-2xl mx-auto">
                    <MavenInvoicePreview
                      client={client}
                      doula={doula}
                      logs={effective}
                      rangeStart={rangeStart}
                      rangeEnd={rangeEnd}
                      invoiceNumber={invoiceNumber}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </>
  );
}
