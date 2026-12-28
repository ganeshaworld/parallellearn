"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Mail,
  CheckCircle2,
  Map,
  Users,
  BookOpenText,
  ArrowRight,
  History,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { CHANGELOG_ENTRIES } from "@/lib/coursesAndGuidesData";
import { saveNewsletterSubscription } from "@/lib/learningProgress";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";

const TRACK_OPTIONS = [
  "Web Development",
  "AI & LLMs",
  "DevOps & Cloud",
  "Data & SQL",
  "Class 10–12 & JEE/NEET",
  "Interview Prep",
];

export default function CommunityPage() {
  const [email, setEmail] = useState("");
  const [tracks, setTracks] = useState<string[]>(["Web Development", "AI & LLMs"]);
  const [subscribed, setSubscribed] = useState(false);

  function toggleTrack(track: string) {
    setTracks((prev) =>
      prev.includes(track) ? prev.filter((t) => t !== track) : [...prev, track]
    );
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    saveNewsletterSubscription(email, tracks);
    setSubscribed(true);
    setEmail("");
  }

  return (
    <LearningShell>
      <div className="space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Community, Newsletters &amp; Changelog
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
            Grow Together with ParallelLearn
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Subscribe to weekly study digests, explore our active changelog, and publish custom roadmaps for your batch or study group.
          </p>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="pl-card p-4">
            <Map className="h-5 w-5 text-indigo-600" />
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {ALL_ROADMAPS.length}
            </p>
            <p className="text-xs text-slate-500">Interactive Roadmaps</p>
          </div>
          <div className="pl-card p-4">
            <BookOpenText className="h-5 w-5 text-emerald-600" />
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              9
            </p>
            <p className="text-xs text-slate-500">Courses &amp; Lesson Packs</p>
          </div>
          <div className="pl-card p-4">
            <Users className="h-5 w-5 text-indigo-600" />
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              100%
            </p>
            <p className="text-xs text-slate-500">Free-Tier MVP</p>
          </div>
          <div className="pl-card p-4">
            <Sparkles className="h-5 w-5 text-amber-600" />
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              15+
            </p>
            <p className="text-xs text-slate-500">World-Class Certs</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Newsletter Subscribe */}
          <section className="pl-card p-6 lg:col-span-2">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Weekly Learning Newsletter
              </h2>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Get new roadmaps, curated guides, interview Q&amp;As, and board exam practice sets. Saved locally until you connect Supabase.
            </p>

            {subscribed ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <p className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                  You&apos;re subscribed!
                </p>
                <p className="mt-1 text-xs">
                  Preference saved for {tracks.length} selected track(s).
                </p>
                <button
                  type="button"
                  onClick={() => setSubscribed(false)}
                  className="mt-3 text-xs font-semibold text-emerald-700 underline cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Pick your tracks
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {TRACK_OPTIONS.map((track) => {
                      const active = tracks.includes(track);
                      return (
                        <button
                          key={track}
                          type="button"
                          onClick={() => toggleTrack(track)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {track}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="nl-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="nl-email"
                    type="email"
                    required
                    className="pl-input mt-1"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <button type="submit" className="pl-btn-primary w-full text-sm">
                  Subscribe Free
                </button>
              </form>
            )}

            <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
              <p className="text-xs font-bold text-indigo-900">
                Build a Custom Learning Roadmap
              </p>
              <p className="mt-1 text-xs text-indigo-800/80">
                Design and share your own topic checklists right inside the Roadmaps Hub.
              </p>
              <Link
                href="/roadmaps"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline"
              >
                Open Roadmaps Hub
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* Actively Maintained Changelog */}
          <section className="pl-card p-6 lg:col-span-3">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Actively Maintained — Changelog
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Continuous updates across roadmaps, assessments, AI Tutor, and learning tools.
            </p>

            <ol className="mt-5 space-y-4 border-l-2 border-indigo-100 pl-5 ml-2">
              {CHANGELOG_ENTRIES.map((entry) => (
                <li key={entry.date} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-indigo-600" />
                  <p className="text-xs font-bold text-indigo-700">{entry.date}</p>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {entry.summary}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </LearningShell>
  );
}
