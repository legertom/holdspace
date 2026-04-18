import type { Appointment } from "@/types";

export const appointments: Appointment[] = [
  {
    id: "a1",
    date: "2026-04-20",
    time: "9:00 PM",
    clientId: "c2",
    clientName: "Jordan Rivera",
    type: "Overnight shift",
    location: "Client home — Crown Heights",
    duration: 600,
  },
  {
    id: "a2",
    date: "2026-04-22",
    time: "10:00 AM",
    clientId: "c1",
    clientName: "Maya Chen",
    type: "Prenatal visit #7",
    location: "Client home — Park Slope",
    duration: 90,
  },
  {
    id: "a3",
    date: "2026-04-23",
    time: "2:00 PM",
    clientId: "c3",
    clientName: "Sasha Weintraub",
    type: "Intake session",
    location: "Holdspace Studio, Gowanus",
    duration: 90,
  },
  {
    id: "a4",
    date: "2026-04-24",
    time: "11:00 AM",
    clientId: "c1",
    clientName: "Maya Chen",
    type: "Hospital tour (Methodist)",
    location: "Methodist Park Slope",
    duration: 120,
  },
];
