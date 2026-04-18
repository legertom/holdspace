export type BenefitProvider = "Carrot" | "Maven" | "Progyny" | "Out of pocket";

export type ReimbursementStatus =
  | null
  | "not-submitted"
  | "ready"
  | "submitted"
  | "under-review"
  | "reimbursed"
  | "denied";

export interface Client {
  id: string;
  name: string;
  initials: string;
  pronouns: string;
  email: string;
  phone: string;
  neighborhood: string;
  pregnancyWeeks: number | null;
  postpartumWeeks?: number;
  babyName?: string;
  babyBornDate?: string;
  dueDate: string;
  careType: "Birth" | "Postpartum" | "Birth + Postpartum";
  benefit: BenefitProvider;
  benefitEmployer: string | null;
  package: string;
  packageValue: number;
  status: "active" | "completed" | "archived";
  nextAppointment: { date: string; time: string; type: string } | null;
  hoursLogged: number;
  reimbursementStatus: ReimbursementStatus;
  reimbursementAmount: number;
  notes: string;
  lastContact: string;
  joinedDate: string;
  tags: string[];
}

export interface ServiceLog {
  id: string;
  clientId: string;
  date: string;
  type: string;
  code: string;
  hours: number;
  rate: number;
  billable: boolean;
  notes: string;
}

export interface Credential {
  id: string;
  body: string;
  type: string;
  number: string;
  expires: string;
  verified: boolean;
  acceptedBy: BenefitProvider[];
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  clientId: string;
  clientName: string;
  type: string;
  location: string;
  duration: number;
}

export interface ActivityItem {
  id: string;
  kind:
    | "package-generated"
    | "reimbursed"
    | "service-logged"
    | "contract-signed"
    | "client-added"
    | "credential-uploaded"
    | "appointment-booked";
  text: string;
  timestamp: string;
  clientId?: string;
  amount?: number;
}

export interface Doula {
  name: string;
  credentials: string;
  practice: string;
  city: string;
  bookingSlug: string;
  email: string;
  phone: string;
  address: string;
  npi: string;
  licenseNumber: string;
  liability: {
    carrier: string;
    policyNumber: string;
    expires: string;
  };
  bio: string;
  initials: string;
}

export interface Invoice {
  id: string;
  number: string;
  clientId: string;
  clientName: string;
  amount: number;
  status: "Paid" | "Sent" | "Draft" | "Overdue";
  date: string;
  dueDate: string;
}

export interface GeneratedDocument {
  id: string;
  clientId: string;
  type: "carrot" | "maven";
  title: string;
  createdAt: string;
}
