import { format, formatDistanceToNowStrict, parseISO } from "date-fns";

export function formatCurrency(amount: number, opts?: { cents?: boolean }) {
  const value = opts?.cents ? amount / 100 : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatDate(iso: string, fmt = "MMM d, yyyy") {
  try {
    return format(parseISO(iso), fmt);
  } catch {
    return iso;
  }
}

export function formatShortDate(iso: string) {
  return formatDate(iso, "MMM d");
}

export function formatRelative(iso: string) {
  try {
    return `${formatDistanceToNowStrict(parseISO(iso))} ago`;
  } catch {
    return iso;
  }
}

export function formatHours(hours: number) {
  if (hours % 1 === 0) return `${hours}h`;
  return `${hours.toFixed(1)}h`;
}

export function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
