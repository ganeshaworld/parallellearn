import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  compact?: boolean;
  className?: string;
}

export function Logo({ href = "/", compact = false, className }: LogoProps) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7h14M5 12h10M5 17h14"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="19" cy="12" r="2.2" fill="#a5b4fc" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-bold tracking-tight text-slate-900">
            Parallel<span className="text-indigo-600">Learn</span>
          </span>
          <span className="text-[10px] font-semibold tracking-wide text-slate-500">
            by <span className="text-indigo-600">Technopie</span>
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="inline-flex items-center">
      {inner}
    </Link>
  );
}
