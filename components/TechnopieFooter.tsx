import Link from "next/link";
import { Globe, ExternalLink, Heart } from "lucide-react";

export function TechnopieFooter() {
  return (
    <footer className="border-t-2 border-slate-900 bg-slate-950 text-slate-300 print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Technopie Brand Column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-300 text-slate-950 shadow-xs">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 7h14M5 12h10M5 17h14"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="19" cy="12" r="2.2" fill="#4f46e5" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="text-lg font-extrabold tracking-tight text-white">
                  Parallel<span className="text-yellow-300">Learn</span>
                </p>
                <p className="text-[11px] font-semibold tracking-wide text-slate-400">
                  A Product by Technopie Consultant Pvt. Ltd.
                </p>
              </div>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Free, industry-ready visual roadmaps, study plans, capstone projects, certifications, and PDF proof portfolios for students, working professionals, and career break returners.
            </p>

            <a
              href="https://www.technopie.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-yellow-300 transition hover:border-yellow-300 hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>www.technopie.in</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          </div>

          {/* Learning Paths */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-white">
              Masterpaths
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/roadmaps" className="hover:text-yellow-300">All 94 Roadmaps</Link></li>
              <li><Link href="/roadmaps/python" className="hover:text-yellow-300">Python</Link></li>
              <li><Link href="/roadmaps/sql" className="hover:text-yellow-300">SQL</Link></li>
              <li><Link href="/roadmaps/data-analyst" className="hover:text-yellow-300">Data Analyst</Link></li>
              <li><Link href="/roadmaps/ai-engineer" className="hover:text-yellow-300">AI Engineer</Link></li>
              <li><Link href="/roadmaps/ai-agents" className="hover:text-yellow-300">AI Agents</Link></li>
            </ul>
          </div>

          {/* Career Tools */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-white">
              Career Facilities
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/tracker" className="hover:text-yellow-300">Progress Tracker &amp; Goals</Link></li>
              <li><Link href="/portfolio" className="hover:text-yellow-300">PDF Proof Portfolio</Link></li>
              <li><Link href="/diagnostic" className="hover:text-yellow-300">3-Min Skill-Gap Check</Link></li>
              <li><Link href="/comeback" className="hover:text-yellow-300">Career Comeback Hub</Link></li>
              <li><Link href="/certifications" className="hover:text-yellow-300">Certifications Guide</Link></li>
              <li><Link href="/projects" className="hover:text-yellow-300">Guided Portfolio Projects</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/tutor" className="hover:text-yellow-300">Free AI Tutor</Link></li>
              <li><Link href="/courses" className="hover:text-yellow-300">Courses &amp; Lessons</Link></li>
              <li><Link href="/guides" className="hover:text-yellow-300">Guides &amp; Q&amp;A</Link></li>
              <li><Link href="/community" className="hover:text-yellow-300">Community &amp; Updates</Link></li>
              <li><Link href="/dashboard" className="hover:text-yellow-300">My Dashboard</Link></li>
              <li><Link href="/auth" className="hover:text-yellow-300">Sign In / Google</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()}{" "}
            <a
              href="https://www.technopie.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white hover:text-yellow-300"
            >
              Technopie Consultant Pvt. Ltd.
            </a>{" "}
            · All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-rose-400 fill-rose-400" /> for learners ·{" "}
            <a
              href="https://www.technopie.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-yellow-300 hover:underline"
            >
              www.technopie.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
