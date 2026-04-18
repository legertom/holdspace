import * as React from "react";
import { Badge } from "@/components/ui/badge";
import type { ReimbursementStatus } from "@/types";

const labelFor: Record<Exclude<ReimbursementStatus, null>, string> = {
  "not-submitted": "Not submitted",
  ready: "Ready to submit",
  submitted: "Submitted",
  "under-review": "Under review",
  reimbursed: "Reimbursed",
  denied: "Denied",
};

const toneFor: Record<
  Exclude<ReimbursementStatus, null>,
  "warn" | "terra" | "submitted" | "muted" | "ok" | "danger"
> = {
  "not-submitted": "muted",
  ready: "warn",
  submitted: "submitted",
  "under-review": "submitted",
  reimbursed: "ok",
  denied: "danger",
};

export function ReimbursementStatusPill({
  status,
}: {
  status: ReimbursementStatus;
}) {
  if (!status) {
    return (
      <Badge tone="outline">
        <span className="h-1.5 w-1.5 rounded-full bg-cream-300" />
        Not applicable
      </Badge>
    );
  }
  return (
    <Badge tone={toneFor[status]}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
      {labelFor[status]}
    </Badge>
  );
}
