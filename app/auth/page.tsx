"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Lock,
  Mail,
  Sparkles,
  Eye,
  EyeOff,
  User,
  CheckCircle2,
  ShieldCheck,
  Map,
  FileBadge2,
  Flame,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { DemoBanner } from "@/components/DemoBanner";
import { createClient } from "@/lib/supabase/client";
import { getWeeklyGoalSettings, saveWeeklyGoalSettings } from "@/lib/learningProgress";
import { isSupabaseConfigured } from "@/lib/utils";

type AuthMode = "signin" | "signup" | "reset";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.27a12 12 0 0 0 0 10.8l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  );
}

function getPasswordStrength(pw: string): { score: 0 | 1 | 2 | 3; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "bg-slate-200" };
  let pts = 0;
  if (pw.length >= 6) pts++;
  if (pw.length >= 10 || (/[A-Z]/.test(pw) && /[0-9]/.test(pw))) pts++;
  if (/[^A-Za-z0-9]/.test(pw) && pw.length >= 8) pts++;
  if (pts <= 1) return { score: 1, label: "Weak", color: "bg-rose-500" };
  if (pts === 2) return { score: 2, label: "Good", color: "bg-amber-500" };
  return { score: 3, label: "Strong", color: "bg-emerald-500" };
}

function formatAuthError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes("provider is not enabled") || msg.includes("unsupported provider")) {
    return "Gmail / Google Sign-In is not enabled in your Supabase project yet. Go to Supabase → Authentication → Providers → Google, toggle it ON, and add your Google Client ID & Secret. You can continue with Email & Password right now.";
  }
  if (msg.includes("email not confirmed")) {
    return "Please confirm your email address first! Check your inbox/spam folder, or click 'Resend confirmation email' below.";
  }
  if (msg.includes("rate limit") || msg.includes("too many requests")) {
    return "Email rate limit reached on Supabase's free tier. Wait a few minutes or disable 'Confirm email' under Supabase → Authentication → Providers → Email for testing.";
  }
  if (msg.includes("invalid login credentials")) {
    return "Invalid email or password. If you're new, switch to 'Create Account' — or check if your signup email still needs confirmation.";
  }
  if (msg.includes("user already registered") || msg.includes("already exists")) {
    return "An account with this email already exists. Switch to 'Sign In' or click 'Forgot password?'.";
  }
  if (msg.includes("signups not allowed")) {
    return "New signups are disabled in Supabase. Enable 'Allow new users to sign up' under Supabase → Authentication → Providers → Email.";
  }
  return raw;
}

export default function AuthPage() {
  const configured = isSupabaseConfigured();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [nextPath, setNextPath] = useState("/dashboard");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState<boolean | null>(null);
  const [showResend, setShowResend] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const strength = getPasswordStrength(password);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) {
      setNextPath(next);
    }
    const modeParam = params.get("mode");
    if (modeParam === "signup") setMode("signup");

    const cbError = params.get("error");
    if (cbError) {
      setError(
        cbError === "auth_callback_failed"
          ? "Verification link expired or invalid. Please sign in or request a new link."
          : formatAuthError(cbError)
      );
    }

    // Check public Supabase Auth settings so users never hit a raw 400 JSON page
    if (configured) {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
      const key =
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
      if (url && key) {
        fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
          .then((r) => (r.ok ? r.json() : null))
          .then((settings: { external?: { google?: boolean } } | null) => {
            if (settings?.external && typeof settings.external.google === "boolean") {
              setGoogleEnabled(settings.external.google);
            }
          })
          .catch(() => {});
      }
    }
  }, [configured]);

  async function handleGoogleSignIn() {
    if (!configured) {
      window.location.assign("/dashboard");
      return;
    }
    setError(null);
    setMessage(null);
    if (googleEnabled === false) {
      setError(
        "Google Sign-In is still turned OFF in Supabase. Enable it once under Supabase Dashboard → Authentication → Providers → Google (add your Google OAuth Client ID & Secret). Until then, you can sign in with your Gmail & Password below."
      );
      return;
    }
    setGoogleLoading(true);
    try {
      const supabase = createClient();
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
          queryParams: {
            access_type: "offline",
            prompt: "select_account",
          },
        },
      });
      if (oauthErr) throw oauthErr;
    } catch (err) {
      const raw = err instanceof Error ? err.message : "Gmail / Google sign-in failed.";
      setError(formatAuthError(raw));
      setGoogleLoading(false);
    }
  }

  async function handleResendConfirmation() {
    if (!email.trim()) {
      setError("Enter your email address above first.");
      return;
    }
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: resendErr } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        },
      });
      if (resendErr) throw resendErr;
      setMessage("Confirmation email resent! Please check your Gmail inbox and spam folder.");
      setShowResend(false);
    } catch (err) {
      setError(formatAuthError(err instanceof Error ? err.message : "Could not resend email."));
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setShowResend(false);

    if (!configured) {
      window.location.assign("/dashboard");
      return;
    }

    if (mode !== "reset" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "signup") {
      if (fullName.trim().length < 2) {
        setError("Please enter your full name (at least 2 characters).");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match. Please re-enter carefully.");
        return;
      }
    }

    setLoading(true);
    try {
      const supabase = createClient();

      if (mode === "reset") {
        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        });
        if (resetErr) throw resetErr;
        setMessage("Password reset link sent! Check your inbox and spam folder.");
        setMode("signin");
      } else if (mode === "signin") {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) {
          if (signInError.message.toLowerCase().includes("email not confirmed")) {
            setShowResend(true);
          }
          throw signInError;
        }
        if (data.session) {
          const metaName = (data.user?.user_metadata?.full_name as string | undefined)?.trim();
          if (metaName) {
            const goals = getWeeklyGoalSettings();
            if (!goals.learnerName) saveWeeklyGoalSettings({ ...goals, learnerName: metaName });
          }
          window.location.assign(nextPath);
          return;
        }
      } else {
        const cleanName = fullName.trim();
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: cleanName },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (signUpError) throw signUpError;

        // Save display name locally so Dashboard & Proof Portfolio greet immediately
        const goals = getWeeklyGoalSettings();
        saveWeeklyGoalSettings({ ...goals, learnerName: cleanName });

        if (data.session) {
          window.location.assign(nextPath);
          return;
        }

        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setError(
            "An account with this email already exists. Switch to 'Sign In' or click 'Forgot password?'."
          );
          setMode("signin");
          return;
        }

        setShowResend(true);
        setMessage(
          "Account created! Check your Gmail inbox (and spam folder) to confirm your address before signing in."
        );
        setMode("signin");
      }
    } catch (err) {
      setError(
        formatAuthError(err instanceof Error ? err.message : "Authentication failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DemoBanner isDemo={!configured} />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-slate-900 bg-white shadow-[0_8px_0_#0f172a] lg:grid-cols-12">
          {/* Left Brand / Value Showcase (Desktop) */}
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-slate-900 p-8 text-white">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-300 text-slate-950 font-black">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 7h14M5 12h10M5 17h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="19" cy="12" r="2.2" fill="#4f46e5" />
                  </svg>
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-lg font-bold tracking-tight text-white">
                    Parallel<span className="text-yellow-300">Learn</span>
                  </span>
                  <span className="text-[10px] font-medium tracking-wide text-slate-400">
                    by Technopie
                  </span>
                </span>
              </Link>

              <p className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-[11px] font-bold text-yellow-300 border border-slate-700">
                <Flame className="h-3.5 w-3.5" />
                100% Free Career Readiness
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight">
                Master future-proof skills with clear visual roadmaps.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Built for students, working professionals, and career break returners. Track progress, build real projects, and showcase a printable proof portfolio.
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <Map className="mt-0.5 h-5 w-5 shrink-0 text-yellow-300" />
                  <span>
                    <strong className="text-white">94 Interactive Flowcharts</strong> — beginner to production mastery.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FileBadge2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-white">1-Page Proof Portfolio</strong> — projects, streaks &amp; certifications.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                  <span>
                    <strong className="text-white">Secure &amp; Private</strong> — powered by Supabase Auth &amp; Google OAuth.
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-1.5">
                {["Python", "SQL", "Data Analyst", "AI Engineer", "AI Agents"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-slate-800 pt-4 text-[11px] text-slate-400">
              ParallelLearn · A Product by Technopie Consultant Pvt. Ltd. ·{" "}
              <a
                href="https://www.technopie.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-yellow-300 hover:underline"
              >
                www.technopie.in
              </a>
            </p>
          </aside>

          {/* Right Form Panel */}
          <main className="lg:col-span-7 p-6 sm:p-10">
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Logo href="/" />
              <Link href="/roadmaps" className="text-xs font-bold text-indigo-600 hover:underline">
                Browse Roadmaps →
              </Link>
            </div>

            <div className="mx-auto max-w-md">
              {/* Segmented Sign In / Create Account Switcher */}
              <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 text-sm font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setError(null);
                    setMessage(null);
                  }}
                  className={`rounded-lg py-2 transition cursor-pointer ${
                    mode === "signin" || mode === "reset"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError(null);
                    setMessage(null);
                  }}
                  className={`rounded-lg py-2 transition cursor-pointer ${
                    mode === "signup"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900">
                {mode === "reset"
                  ? "Reset your password"
                  : mode === "signin"
                  ? "Welcome back"
                  : "Create your free account"}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {mode === "reset"
                  ? "Enter your email and we'll send a secure reset link."
                  : mode === "signin"
                  ? "Sign in with your Gmail / Google account or email."
                  : "Start tracking roadmaps, certifications, and your portfolio in seconds."}
              </p>

              {!configured && (
                <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs text-indigo-900">
                  <p className="flex items-center gap-1.5 font-semibold">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    Local Mode active — explore freely without signing in!
                  </p>
                  <Link href="/dashboard" className="pl-btn-primary mt-3 w-full text-sm">
                    Open Learning Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}

              {/* Primary Gmail / Google Button */}
              {mode !== "reset" && (
                <>
                  <button
                    type="button"
                    disabled={loading || googleLoading}
                    onClick={handleGoogleSignIn}
                    className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-3 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition hover:border-slate-900 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
                  >
                    <GoogleIcon />
                    <span>
                      {googleLoading
                        ? "Connecting to Google..."
                        : mode === "signup"
                        ? "Sign up with Gmail / Google"
                        : "Continue with Gmail / Google"}
                    </span>
                  </button>

                  <div className="my-5 flex items-center gap-3">
                    <span className="h-px flex-1 bg-slate-200" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      or with email
                    </span>
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>
                </>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-bold text-slate-700">
                      Full Name
                    </label>
                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        required={configured}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="pl-input pl-10"
                        placeholder="e.g., Priya Sharma"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-bold text-slate-700">
                    Email address (Gmail or any email)
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      required={configured}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-input pl-10"
                      placeholder="you@gmail.com"
                    />
                  </div>
                </div>

                {mode !== "reset" && (
                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="auth-password" className="block text-xs font-bold text-slate-700">
                        Password
                      </label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode("reset");
                            setError(null);
                          }}
                          className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={mode === "signin" ? "current-password" : "new-password"}
                        required={configured}
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-input pl-10 pr-10"
                        placeholder={
                          mode === "signup" ? "At least 6 characters" : "Enter your password"
                        }
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {/* Password Strength Bar on Sign Up */}
                    {mode === "signup" && password.length > 0 && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="grid flex-1 grid-cols-3 gap-1">
                          {[1, 2, 3].map((level) => (
                            <span
                              key={level}
                              className={`h-1.5 rounded-full transition ${
                                strength.score >= level ? strength.color : "bg-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 w-12 text-right">
                          {strength.label}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="auth-confirm-password"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Confirm Password
                    </label>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-confirm-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        required={configured}
                        minLength={6}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="pl-input pl-10"
                        placeholder="Re-enter password"
                      />
                    </div>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-rose-700">
                    {error}
                  </p>
                )}

                {message && (
                  <p className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{message}</span>
                  </p>
                )}

                {showResend && configured && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleResendConfirmation}
                    className="w-full text-center text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
                  >
                    Resend confirmation email
                  </button>
                )}

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="pl-btn-primary w-full text-sm"
                >
                  {loading
                    ? "Please wait..."
                    : mode === "reset"
                    ? "Send Reset Link"
                    : mode === "signin"
                    ? "Sign In"
                    : "Create Free Account"}
                  <ArrowRight className="h-4 w-4" />
                </button>

                {mode === "reset" && (
                  <button
                    type="button"
                    onClick={() => setMode("signin")}
                    className="w-full text-center text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    ← Back to Sign In
                  </button>
                )}
              </form>

              <p className="mt-6 text-center text-[11px] leading-relaxed text-slate-500">
                By continuing, you agree to use ParallelLearn responsibly. No paid subscription required.{" "}
                <Link href="/roadmaps" className="font-semibold text-indigo-600 hover:underline">
                  Explore without account →
                </Link>
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
