"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, Activity, FileBadge2, Bot } from "lucide-react";
import { Navbar } from "./Navbar";
import { BackToTop } from "./BackToTop";
import { TechnopieFooter } from "./TechnopieFooter";
import { cn } from "@/lib/utils";

const MOBILE_TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/roadmaps", label: "Roadmaps", icon: Map },
  { href: "/tracker", label: "Tracker", icon: Activity },
  { href: "/portfolio", label: "Portfolio", icon: FileBadge2 },
  { href: "/tutor", label: "AI Tutor", icon: Bot },
];

export function LearningShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-10">
        {children}
      </main>
      <div className="print:hidden">
        <BackToTop />
      </div>
      <TechnopieFooter />

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden print:hidden"
      >
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-semibold",
                active ? "text-indigo-600" : "text-slate-500"
              )}
            >
              <Icon className="h-4.5 w-4.5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
