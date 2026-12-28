"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="pl-card max-w-md p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-xl font-extrabold text-slate-900">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Don&apos;t worry — your saved progress and roadmaps are safe. Try reloading this view.
        </p>
        <div className="mt-6 flex justify-center gap-2.5">
          <button type="button" onClick={reset} className="pl-btn-primary text-sm">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
          <Link href="/" className="pl-btn-secondary text-sm">
            <Home className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
