import * as React from "react";
import { Badge } from "@/components/ui/badge";
import type { BenefitProvider } from "@/types";

const toneFor: Record<BenefitProvider, "carrot" | "maven" | "progyny" | "oop"> = {
  Carrot: "carrot",
  Maven: "maven",
  Progyny: "progyny",
  "Out of pocket": "oop",
};

export function BenefitBadge({
  provider,
  employer,
}: {
  provider: BenefitProvider;
  employer?: string | null;
}) {
  return (
    <Badge tone={toneFor[provider]}>
      {provider}
      {employer ? <span className="opacity-70">· {employer}</span> : null}
    </Badge>
  );
}
