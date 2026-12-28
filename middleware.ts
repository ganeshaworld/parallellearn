import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

// Run auth session checks ONLY on protected /dashboard routes so public
// landing, roadmaps, certifications, tracker, and student test pages stay instant.
export const config = {
  matcher: ["/dashboard/:path*"],
};
