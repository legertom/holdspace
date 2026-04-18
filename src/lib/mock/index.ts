import { clients } from "./clients";
import { serviceLogs } from "./service-logs";
import { appointments } from "./appointments";
import { activity } from "./activity";
import { credentials } from "./credentials";
import { invoices } from "./invoices";
import { doula } from "./doula";

export { clients, serviceLogs, appointments, activity, credentials, invoices, doula };

export async function getDoula() {
  return doula;
}

export async function getClients() {
  return clients;
}

export async function getClient(id: string) {
  return clients.find((c) => c.id === id) ?? null;
}

export async function getServiceLogsForClient(clientId: string) {
  return serviceLogs.filter((s) => s.clientId === clientId);
}

export async function getAllServiceLogs() {
  return serviceLogs;
}

export async function getAppointments() {
  return appointments;
}

export async function getActivity() {
  return activity;
}

export async function getCredentials() {
  return credentials;
}

export async function getInvoices() {
  return invoices;
}
