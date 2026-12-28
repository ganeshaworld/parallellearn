"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import { getWeeklyGoalSettings, saveWeeklyGoalSettings } from "@/lib/learningProgress";

export interface AuthUserState {
  user: User | null;
  displayName: string;
  email: string;
  avatarUrl: string | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export function useAuthUser(): AuthUserState {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(configured);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    const supabase = createClient();
    let mounted = true;

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!mounted) return;
        const u = data.user ?? null;
        setUser(u);
        if (u) syncLearnerName(u);
        setLoading(false);
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const u = session?.user ?? null;
      setUser(u);
      if (u) syncLearnerName(u);
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [configured]);

  async function signOut() {
    if (!configured) {
      window.location.assign("/");
      return;
    }
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.assign("/");
  }

  const meta = (user?.user_metadata ?? {}) as Record<string, unknown>;
  const rawName =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    (user?.email ? user.email.split("@")[0] : "");

  const avatarUrl =
    (typeof meta.avatar_url === "string" && meta.avatar_url) ||
    (typeof meta.picture === "string" && meta.picture) ||
    null;

  return {
    user,
    displayName: rawName || "Learner",
    email: user?.email ?? "",
    avatarUrl,
    loading,
    signOut,
  };
}

function syncLearnerName(u: User) {
  const meta = (u.user_metadata ?? {}) as Record<string, unknown>;
  const name =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    "";
  if (!name) return;
  const current = getWeeklyGoalSettings();
  if (!current.learnerName) {
    saveWeeklyGoalSettings({ ...current, learnerName: name });
  }
}
