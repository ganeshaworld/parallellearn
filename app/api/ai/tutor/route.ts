import { NextResponse } from "next/server";
import { z } from "zod";
import { generateTutorReply } from "@/lib/aiTutor";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const tutorRequestSchema = z.object({
  message: z.string().trim().min(1, "Please enter a question.").max(1200),
  topic: z.string().trim().max(120).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .max(12)
    .default([]),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`ai-tutor:${ip}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many questions in a minute. Retry in ${limit.retryAfterSec}s.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  try {
    const body = await request.json();
    const parsed = tutorRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request." },
        { status: 400 }
      );
    }

    const result = await generateTutorReply(parsed.data);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "AI Tutor could not respond right now. Please retry." },
      { status: 500 }
    );
  }
}
