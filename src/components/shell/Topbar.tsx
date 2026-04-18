"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { clients } from "@/lib/mock";

function breadcrumb(path: string): Array<{ label: string; href?: string }> {
  if (path === "/dashboard") return [{ label: "Dashboard" }];
  const parts = path.split("/").filter(Boolean);
  const crumbs: Array<{ label: string; href?: string }> = [];
  if (parts[0]) {
    crumbs.push({
      label: parts[0].charAt(0).toUpperCase() + parts[0].slice(1),
      href: parts.length > 1 ? `/${parts[0]}` : undefined,
    });
  }
  if (parts[0] === "clients" && parts[1]) {
    const c = clients.find((client) => client.id === parts[1]);
    crumbs.push({ label: c?.name ?? parts[1] });
  } else if (parts[1]) {
    crumbs.push({
      label: parts[1].charAt(0).toUpperCase() + parts[1].slice(1),
    });
  }
  return crumbs;
}

export function Topbar() {
  const pathname = usePathname();
  const crumbs = breadcrumb(pathname);

  return (
    <header className="h-16 border-b border-cream-200 bg-cream-50/80 backdrop-blur-md sticky top-0 z-20">
      <div className="h-full px-6 md:px-10 flex items-center gap-6">
        <nav className="flex items-center gap-2 text-sm text-ink-muted pl-10 md:pl-0">
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 ? <span className="text-cream-300">/</span> : null}
              {c.href ? (
                <Link
                  href={c.href}
                  className="hover:text-moss-800 transition-colors"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="text-moss-800 font-medium">{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <div className="flex-1 max-w-md hidden lg:block">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              placeholder="Search clients, services, documents…"
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-cream-100 border border-cream-200 text-sm placeholder:text-ink-muted/70 focus:outline-none focus:border-moss-800/40"
            />
          </div>
        </div>
        <button
          className="ml-auto relative h-9 w-9 rounded-lg hover:bg-cream-200/60 flex items-center justify-center text-moss-800"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-terra-500" />
        </button>
      </div>
    </header>
  );
}
