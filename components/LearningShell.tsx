import { Navbar } from "./Navbar";
import { BackToTop } from "./BackToTop";

export function LearningShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <BackToTop />
      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-xs text-slate-500">
        <p className="font-medium text-slate-700">
          ParallelLearn Learning Hub — Powered by Technopie Consultant Pvt. Ltd.
        </p>
        <p className="mt-1">
          Interactive roadmaps, AI Tutor, courses, projects &amp; assessments — 100% free tier.
        </p>
      </footer>
    </div>
  );
}
