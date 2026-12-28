import Link from "next/link";
import { Map, Home, Activity } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <Logo href="/" />
      <div className="pl-card mt-6 max-w-md p-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
          404 · Page Not Found
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          Looks like this route took a detour
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Jump straight back into your roadmaps, tracker, or homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href="/roadmaps" className="pl-btn-primary text-sm">
            <Map className="h-4 w-4" />
            Roadmaps
          </Link>
          <Link href="/tracker" className="pl-btn-secondary text-sm">
            <Activity className="h-4 w-4" />
            My Tracker
          </Link>
          <Link href="/" className="pl-btn-secondary text-sm">
            <Home className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
