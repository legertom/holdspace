"use client";

import * as React from "react";
import {
  activity as seedActivity,
  clients as seedClients,
  invoices as seedInvoices,
} from "@/lib/mock";
import type {
  ActivityItem,
  Client,
  GeneratedDocument,
  Invoice,
  ReimbursementStatus,
} from "@/types";

interface StoreState {
  clients: Client[];
  activity: ActivityItem[];
  invoices: Invoice[];
  documents: GeneratedDocument[];
  updateReimbursementStatus: (clientId: string, status: ReimbursementStatus) => void;
  addDocument: (doc: Omit<GeneratedDocument, "id" | "createdAt">) => GeneratedDocument;
  addActivity: (item: Omit<ActivityItem, "id" | "timestamp">) => void;
  updateClientNotes: (clientId: string, notes: string) => void;
  updateInvoiceStatus: (invoiceId: string, status: Invoice["status"]) => void;
}

const StoreContext = React.createContext<StoreState | null>(null);

function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = React.useState<Client[]>(seedClients);
  const [activity, setActivity] = React.useState<ActivityItem[]>(seedActivity);
  const [invoices, setInvoices] = React.useState<Invoice[]>(seedInvoices);
  const [documents, setDocuments] = React.useState<GeneratedDocument[]>([]);

  const updateReimbursementStatus = React.useCallback(
    (clientId: string, status: ReimbursementStatus) => {
      setClients((prev) =>
        prev.map((c) => (c.id === clientId ? { ...c, reimbursementStatus: status } : c)),
      );
    },
    [],
  );

  const addDocument = React.useCallback(
    (doc: Omit<GeneratedDocument, "id" | "createdAt">) => {
      const newDoc: GeneratedDocument = {
        ...doc,
        id: uid("doc"),
        createdAt: new Date().toISOString(),
      };
      setDocuments((prev) => [newDoc, ...prev]);
      return newDoc;
    },
    [],
  );

  const addActivity = React.useCallback(
    (item: Omit<ActivityItem, "id" | "timestamp">) => {
      setActivity((prev) => [
        { ...item, id: uid("ev"), timestamp: new Date().toISOString() },
        ...prev,
      ]);
    },
    [],
  );

  const updateClientNotes = React.useCallback((clientId: string, notes: string) => {
    setClients((prev) => prev.map((c) => (c.id === clientId ? { ...c, notes } : c)));
  }, []);

  const updateInvoiceStatus = React.useCallback(
    (invoiceId: string, status: Invoice["status"]) => {
      setInvoices((prev) =>
        prev.map((i) => (i.id === invoiceId ? { ...i, status } : i)),
      );
    },
    [],
  );

  const value = React.useMemo<StoreState>(
    () => ({
      clients,
      activity,
      invoices,
      documents,
      updateReimbursementStatus,
      addDocument,
      addActivity,
      updateClientNotes,
      updateInvoiceStatus,
    }),
    [
      clients,
      activity,
      invoices,
      documents,
      updateReimbursementStatus,
      addDocument,
      addActivity,
      updateClientNotes,
      updateInvoiceStatus,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
