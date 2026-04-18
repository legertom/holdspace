"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Receipt,
  FileBadge2,
  BadgeCheck,
  Settings,
  ChevronDown,
  Link2,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { doula } from "@/lib/mock/doula";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/benefits", label: "Benefits", icon: BadgeCheck },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/credentials", label: "Credentials", icon: FileBadge2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [lastPath, setLastPath] = React.useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="md:hidden fixed top-3 left-3 z-50 h-9 w-9 rounded-lg bg-cream-100 border border-cream-200 flex items-center justify-center text-moss-800"
        aria-label="Toggle menu"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-[240px] bg-cream-100 border-r border-cream-200 flex flex-col",
          "transition-transform duration-200",
          "md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="px-6 pt-8 pb-10">
          <Link
            href="/dashboard"
            className="font-display text-2xl text-moss-900 tracking-[-0.01em] inline-flex items-baseline gap-1"
          >
            Holdspace
            <span className="h-[6px] w-[6px] rounded-full bg-terra-500 translate-y-[-2px]" />
          </Link>
        </div>
        <nav className="flex-1 px-3 space-y-0.5">
          {nav.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-moss-800 text-cream-50"
                    : "text-moss-800 hover:bg-cream-200/60",
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2 : 1.75} />
                <span className={cn(active && "font-medium")}>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-cream-200">
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-cream-200/60 transition">
              <Avatar initials={doula.initials} size="md" />
              <div className="flex-1 text-left min-w-0">
                <div className="text-sm font-medium text-moss-900 truncate">
                  {doula.name}
                </div>
                <div className="text-[12px] text-ink-muted truncate">
                  {doula.credentials}
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-ink-muted" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="w-[220px]">
              <DropdownMenuItem
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `https://holdspace.co/book/${doula.bookingSlug}`,
                  );
                  toast.success("Booking link copied");
                }}
              >
                <Link2 className="h-4 w-4" /> Copy booking link
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast("Signed out (demo)")}>
                <LogOut className="h-4 w-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
      {open ? (
        <div
          className="md:hidden fixed inset-0 z-30 bg-moss-900/30"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
