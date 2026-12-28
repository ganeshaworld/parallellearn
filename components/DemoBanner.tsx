"use client";

import { useState } from "react";
import { Info, X } from "lucide-react";

export function DemoBanner({ isDemo }: { isDemo: boolean }) {
  const [dismissed, setDismissed] = useState(false);

  if (!isDemo || dismissed) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <p className="flex items-center gap-2 leading-snug">
          <Info className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Local Mode:</strong> Your progress, study logs, projects, and certifications are saved locally in your browser. Add free Supabase keys in{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
              .env.local
            </code>{" "}
            to enable cloud database &amp; auth.
          </span>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="rounded-md p-1 text-amber-700 hover:bg-amber-100"
          aria-label="Dismiss demo banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
