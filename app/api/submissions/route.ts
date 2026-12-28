import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { findDemoTestBySlug } from "@/lib/demoData";
import { evaluateAttempt } from "@/lib/scoring";
import { submissionRequestSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { createId, isSupabaseConfigured } from "@/lib/utils";
import type { Question, Submission } from "@/types";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`submit:${ip}`, 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please wait ${limit.retryAfterSec}s.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  try {
    const body = await request.json();
    const parsed = submissionRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid submission payload." },
        { status: 400 }
      );
    }

    const { testSlug, studentName, studentIdentifier, answers } = parsed.data;

    if (!isSupabaseConfigured()) {
      const demoTest = findDemoTestBySlug(testSlug);
      if (!demoTest) {
        return NextResponse.json({ error: "Test not found or not published." }, { status: 404 });
      }

      const evaluation = evaluateAttempt(demoTest.questions_json, answers);
      const submission: Submission = {
        id: createId("demo-sub"),
        test_id: demoTest.id,
        student_id: null,
        student_name: studentName,
        student_identifier: studentIdentifier,
        answers_json: answers,
        score: evaluation.score,
        total_questions: evaluation.totalQuestions,
        weak_topics: evaluation.weakTopics,
        strong_topics: evaluation.strongTopics,
        submitted_at: new Date().toISOString(),
      };

      return NextResponse.json(
        { submission, evaluation, review: demoTest.questions_json, isDemo: true },
        { status: 201 }
      );
    }

    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
    }

    const { data: test, error: testError } = await supabase
      .from("tests")
      .select("id, questions_json, is_published")
      .eq("slug", testSlug)
      .eq("is_published", true)
      .maybeSingle();

    if (testError) return NextResponse.json({ error: testError.message }, { status: 500 });
    if (!test) {
      return NextResponse.json(
        { error: "This test link is invalid or unpublished." },
        { status: 404 }
      );
    }

    const questions = (test.questions_json ?? []) as Question[];
    if (questions.length === 0) {
      return NextResponse.json({ error: "This test has no questions yet." }, { status: 400 });
    }

    const evaluation = evaluateAttempt(questions, answers);

    const { error: insertError } = await supabase.from("submissions").insert({
      test_id: test.id,
      student_id: null,
      student_name: studentName,
      student_identifier: studentIdentifier,
      answers_json: answers,
      score: evaluation.score,
      total_questions: evaluation.totalQuestions,
      weak_topics: evaluation.weakTopics,
      strong_topics: evaluation.strongTopics,
    });

    if (insertError) return NextResponse.json({ error: insertError.message }, { status: 400 });

    const submission: Submission = {
      id: createId("sub"),
      test_id: test.id,
      student_id: null,
      student_name: studentName,
      student_identifier: studentIdentifier,
      answers_json: answers,
      score: evaluation.score,
      total_questions: evaluation.totalQuestions,
      weak_topics: evaluation.weakTopics,
      strong_topics: evaluation.strongTopics,
      submitted_at: new Date().toISOString(),
    };

    return NextResponse.json(
      { submission, evaluation, review: questions, isDemo: false },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not submit your test. Please check your connection and try again." },
      { status: 500 }
    );
  }
}
