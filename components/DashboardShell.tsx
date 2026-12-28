"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Map,
  Bot,
  GraduationCap,
  FolderKanban,
  BookOpenText,
  Sparkles,
  Activity,
  Award,
  HeartHandshake,
  Compass,
  FileBadge2,
} from "lucide-react";
import { Logo } from "./Logo";
import { DemoBanner } from "./DemoBanner";
import { cn, isSupabaseConfigured } from "@/lib/utils";
import { useAuthUser } from "@/lib/useAuthUser";

const CORE_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/tracker", label: "My Tracker", icon: Activity },
  { href: "/roadmaps", label: "Roadmaps", icon: Map },
  { href: "/diagnostic", label: "Skill Check", icon: Compass },
  { href: "/comeback", label: "Comeback Hub", icon: HeartHandshake },
];

const RESOURCE_ITEMS = [
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/certifications", label: "Certifications", icon: Award },
  { href: "/courses", label: "Courses", icon: GraduationCap },
  { href: "/guides", label: "Guides & Q&A", icon: BookOpenText },
  { href: "/portfolio", label: "Proof Portfolio", icon: FileBadge2 },
  { href: "/tutor", label: "AI Tutor", icon: Bot },
  { href: "/community", label: "Community", icon: Sparkles },
];

const MOBILE_BAR = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/roadmaps", label: "Roadmaps", icon: Map },
  { href: "/tracker", label: "Tracker", icon: Activity },
  { href: "/comeback", label: "Comeback", icon: HeartHandshake },
  { href: "/portfolio", label: "Portfolio", icon: FileBadge2 },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const configured = isSupabaseConfigured();
  const { user, displayName, email, avatarUrl, signOut } = useAuthUser();
  const initial = (displayName[0] ?? "U").toUpperCase();

  async function handleSignOut() {
    await signOut();
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DemoBanner isDemo={!configured} />

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-60 md:flex-col md:border-r md:border-slate-200 md:bg-white">
          <div className="flex h-16 items-center border-b border-slate-100 px-5">
            <Logo href="/" />
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-5">
            <div className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                My Learning
              </p>
              {CORE_ITEMS.map(({ href, label, icon: Icon }) => {
                const active =
                  href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Build &amp; Grow
              </p>
              {RESOURCE_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="space-y-2 border-t border-slate-100 p-3">
            {user && (
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    className="h-8 w-8 shrink-0 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {initial}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900">{displayName}</p>
                  <p className="truncate text-[10.5px] text-slate-500">{email}</p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{configured ? "Sign Out" : "Back to Home"}</span>
            </button>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Mobile Top Bar */}
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 md:hidden">
            <Logo href="/" />
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              {configured ? "Sign Out" : "Home"}
            </button>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-8">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
      >
        {MOBILE_BAR.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium",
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
