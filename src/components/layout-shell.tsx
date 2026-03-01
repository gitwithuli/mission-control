"use client";

import { usePathname } from "next/navigation";
import { NavSidebar } from "./nav-sidebar";
import { HeaderBar } from "./header-bar";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex">
      <NavSidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderBar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          {children}
        </main>
      </div>
    </div>
  );
}
