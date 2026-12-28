"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-900 bg-yellow-300 text-slate-950 shadow-[0_2px_0_#0f172a] transition hover:-translate-y-0.5 hover:bg-yellow-200 cursor-pointer md:bottom-5 md:right-5"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
