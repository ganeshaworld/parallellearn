"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Mail, Sparkles } from "lucide-react";
import { Logo } from "@/components/Logo";
import { DemoBanner } from "@/components/DemoBanner";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";

type AuthMode = "signin" | "signup" | "reset";

function formatAuthError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes("provider is not enabled") || msg.includes("unsupported provider")) {
    return "Google Sign-In is not enabled in Supabase yet. Use Email & Password below (or enable Google under Supabase → Authentication → Providers).";
  }
  if (msg.includes("email not confirmed")) {
    return "Please confirm your email address first! Check your inbox/spam folder, or click 'Resend confirmation email' below.";
  }
  if (msg.includes("rate limit") || msg.includes("too many requests")) {
    return "Supabase email rate limit reached (free tier allows only a few emails/hour). Wait a few minutes or disable 'Confirm email' in Supabase → Authentication → Providers → Email for testing.";
  }
  if (msg.includes("invalid login credentials")) {
    return "Invalid email or password. If you haven't created an account yet, switch to 'Create Account' — or check if your signup email still needs confirmation.";
  }
  if (msg.includes("user already registered") || msg.includes("already exists")) {
    return "An account with this email already exists. Switch to 'Sign In' or use 'Forgot password?'.";
  }
  if (msg.includes("signups not allowed")) {
    return "New signups are disabled in Supabase. Enable 'Allow new users to sign up' under Supabase → Authentication → Providers → Email.";
  }
  return raw;
}

export default function AuthPage() {
  const configured = isSupabaseConfigured();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nextPath, setNextPath] = useState("/dashboard");
  const [loading, setLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) {
      setNextPath(next);
    }
    const cbError = params.get("error");
    if (cbError) {
      setError(
        cbError === "auth_callback_failed"
          ? "Verification link expired or invalid. Please sign in or request a new confirmation email."
          : formatAuthError(cbError)
      );
    }
  }, []);

  async function handleGoogleSignIn() {
    if (!configured) {
      window.location.assign("/dashboard");
      return;
    }
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        },
      });
      if (oauthErr) throw oauthErr;
    } catch (err) {
      const raw = err instanceof Error ? err.message : "Google sign-in failed.";
      setError(formatAuthError(raw));
      setLoading(false);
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
      setMessage("Confirmation email resent! Please check your inbox and spam folder.");
      setShowResend(false);
    } catch (err) {
      const raw = err instanceof Error ? err.message : "Could not resend confirmation email.";
      setError(formatAuthError(raw));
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

    setLoading(true);
    try {
      const supabase = createClient();

      if (mode === "reset") {
        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        });
        if (resetErr) throw resetErr;
        setMessage("Password reset link sent! Check your email inbox and spam folder.");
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
          // Full navigation guarantees fresh SSR auth cookies reach Next.js middleware
          window.location.assign(nextPath);
          return;
        }
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (signUpError) throw signUpError;

        if (data.session) {
          window.location.assign(nextPath);
          return;
        }

        // Supabase returns identities: [] when signup email already exists & confirm email is enabled
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setError(
            "An account with this email already exists. Switch to 'Sign In' or click 'Forgot password?'."
          );
          setMode("signin");
          return;
        }

        setShowResend(true);
        setMessage(
          "Account created! Check your inbox (and spam folder) for the confirmation link before signing in."
        );
        setMode("signin");
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : "Authentication failed. Please try again.";
      setError(formatAuthError(raw));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DemoBanner isDemo={!configured} />

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="mb-6">
          <Logo href="/" />
        </div>

        <div className="pl-card w-full max-w-md p-6 sm:p-8">
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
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

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            {mode === "reset"
              ? "Reset your password"
              : mode === "signin"
              ? "Welcome back to ParallelLearn"
              : "Start your free workspace"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {mode === "reset"
              ? "Enter your registered email and we'll send a secure reset link."
              : "For students, working professionals, and career break returners."}
          </p>

          {!configured && (
            <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs text-indigo-900">
              <p className="flex items-center gap-1.5 font-semibold">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                Local Mode active — no account required!
              </p>
              <Link href="/dashboard" className="pl-btn-primary mt-3 w-full text-sm">
                Open Learning Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {configured && mode !== "reset" && (
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleSignIn}
              className="pl-btn-secondary mt-5 w-full text-sm"
            >
              Continue with Google
            </button>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="auth-email" className="block text-sm font-medium text-slate-700">
                Email address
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
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {mode !== "reset" && (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="auth-password" className="block text-sm font-medium text-slate-700">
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
                    type="password"
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    required={configured}
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-input pl-10"
                    placeholder="Minimum 6 characters"
                  />
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs leading-relaxed text-rose-700">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-800">
                {message}
              </p>
            )}

            {showResend && configured && (
              <button
                type="button"
                disabled={loading}
                onClick={handleResendConfirmation}
                className="w-full text-center text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Resend confirmation email
              </button>
            )}

            <button type="submit" disabled={loading} className="pl-btn-primary w-full">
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

          <p className="mt-5 text-center text-xs text-slate-500">
            Want to explore without an account? Open{" "}
            <Link href="/roadmaps" className="font-semibold text-indigo-600 hover:underline">
              all 94 roadmaps
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
