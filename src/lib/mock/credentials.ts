import type { Credential } from "@/types";

export const credentials: Credential[] = [
  {
    id: "cr1",
    body: "DONA International",
    type: "Certified Birth Doula",
    number: "DB-184229",
    expires: "2027-03-15",
    verified: true,
    acceptedBy: ["Carrot", "Maven", "Progyny"],
  },
  {
    id: "cr2",
    body: "DONA International",
    type: "Certified Postpartum Doula",
    number: "PPD-205588",
    expires: "2026-11-02",
    verified: true,
    acceptedBy: ["Carrot", "Maven", "Progyny"],
  },
  {
    id: "cr3",
    body: "CM&F Group",
    type: "Professional Liability Insurance",
    number: "CMF-2026-40217",
    expires: "2026-09-30",
    verified: true,
    acceptedBy: [],
  },
];
