"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, X, LogOut } from "lucide-react";
import { Logo } from "./Logo";
import { QuickSearchModal } from "./QuickSearchModal";
import { useAuthUser } from "@/lib/useAuthUser";

const NAV_LINKS = [
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/guides", label: "Guides" },
  { href: "/tutor", label: "AI Tutor" },
  { href: "/tracker", label: "Tracker" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, displayName, avatarUrl, signOut } = useAuthUser();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const firstName = displayName.split(/\s+/)[0] || "Dashboard";
  const initial = (firstName[0] ?? "U").toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2.5 px-4 sm:px-6">
          <Logo href="/" />

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search (Ctrl+K)"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:bg-white hover:text-slate-900 cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline rounded border border-slate-300 bg-white px-1 py-0.5 text-[10px] font-bold text-slate-500">
                Ctrl K
              </kbd>
            </button>

            {user ? (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-900 hover:border-slate-900 hover:bg-white whitespace-nowrap"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-6 w-6 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                      {initial}
                    </span>
                  )}
                  <span className="hidden sm:inline max-w-[100px] truncate">
                    {firstName}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  aria-label="Sign Out"
                  title="Sign Out"
                  className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="hidden sm:inline-flex items-center rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[38px] items-center rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 whitespace-nowrap"
                >
                  Start Free
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/comeback"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 bg-emerald-50"
              >
                Comeback Hub
              </Link>
              <Link
                href="/diagnostic"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Skill Check
              </Link>
              <Link
                href="/portfolio"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Proof Portfolio
              </Link>
              <Link
                href="/courses"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Courses
              </Link>
              <Link
                href="/community"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Community
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-700 bg-rose-50 cursor-pointer"
                >
                  Sign Out ({firstName})
                </button>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50"
                >
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <QuickSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
