"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Terminal,
  KanbanSquare,
  Brain,
  ScrollText,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/terminal", icon: Terminal, label: "Terminal" },
  { href: "/tasks", icon: KanbanSquare, label: "Tasks" },
  { href: "/memory", icon: Brain, label: "Memory" },
  { href: "/logs", icon: ScrollText, label: "Logs" },
];

export function NavSidebar() {
  const pathname = usePathname();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden md:flex flex-col w-[60px] bg-surface border-r border-border shrink-0">
        <div className="flex-1 flex flex-col items-center pt-4 gap-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : "text-text-dim hover:text-text hover:bg-surface-2"
                }`}
              >
                <Icon className="w-5 h-5" />
              </Link>
            );
          })}
        </div>
        <div className="flex flex-col items-center pb-4">
          <button
            onClick={handleLogout}
            title="Logout"
            className="w-10 h-10 flex items-center justify-center rounded-xl text-text-dim hover:text-red hover:bg-surface-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile bottom tabs */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-50 flex">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-[10px] transition-colors ${
                active ? "text-accent" : "text-text-dim"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
