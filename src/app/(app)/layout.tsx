import * as React from "react";
import { Sidebar } from "@/components/shell/Sidebar";
import { Topbar } from "@/components/shell/Topbar";
import { StoreProvider } from "@/lib/store";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <TooltipProvider delayDuration={150}>
        <div className="min-h-screen bg-cream-50">
          <Sidebar />
          <div className="md:pl-[240px] min-h-screen flex flex-col">
            <Topbar />
            <div className="md:hidden bg-blush-200/60 border-b border-cream-200 px-6 py-2.5 text-[12px] text-moss-900 text-center">
              This is an investor demo — best viewed on a desktop browser.
            </div>
            <main className="flex-1 px-6 md:px-10 py-8 max-w-[1320px] w-full mx-auto fade-rise">
              {children}
            </main>
          </div>
        </div>
      </TooltipProvider>
    </StoreProvider>
  );
}
