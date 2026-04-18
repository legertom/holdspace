import type { ActivityItem } from "@/types";

export const activity: ActivityItem[] = [
  {
    id: "ev1",
    kind: "package-generated",
    text: "Carrot package ready for Jordan Rivera",
    timestamp: "2026-04-18T14:52:00Z",
    clientId: "c2",
  },
  {
    id: "ev2",
    kind: "service-logged",
    text: "Logged 4h daytime visit for Jordan Rivera",
    timestamp: "2026-04-18T13:10:00Z",
    clientId: "c2",
  },
  {
    id: "ev3",
    kind: "reimbursed",
    text: "Priya Desai reimbursement confirmed",
    timestamp: "2026-04-17T19:00:00Z",
    clientId: "c4",
    amount: 3600,
  },
  {
    id: "ev4",
    kind: "service-logged",
    text: "Logged overnight support for Jordan Rivera",
    timestamp: "2026-04-17T07:04:00Z",
    clientId: "c2",
  },
  {
    id: "ev5",
    kind: "contract-signed",
    text: "Maya Chen signed the updated service agreement",
    timestamp: "2026-04-10T10:40:00Z",
    clientId: "c1",
  },
  {
    id: "ev6",
    kind: "appointment-booked",
    text: "Sasha Weintraub booked intake session",
    timestamp: "2026-04-02T15:12:00Z",
    clientId: "c3",
  },
  {
    id: "ev7",
    kind: "client-added",
    text: "Added Sasha Weintraub to clients",
    timestamp: "2026-04-02T15:10:00Z",
    clientId: "c3",
  },
  {
    id: "ev8",
    kind: "credential-uploaded",
    text: "Renewed CM&F liability insurance certificate",
    timestamp: "2026-03-28T09:30:00Z",
  },
];
