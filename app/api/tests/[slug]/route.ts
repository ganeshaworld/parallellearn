import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { findDemoTestBySlug } from "@/lib/demoData";
import { isSupabaseConfigured } from "@/lib/utils";
import type { Question } from "@/types";

/**
 * Safe public quiz endpoint for /test/[slug].
 * Strips `correctIndex` and `explanation` so students cannot read the answer key
 * in browser DevTools before submitting. Grading + explanations return ONLY
 * after POST /api/submissions.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return NextResponse.json({ error: "Invalid test slug." }, { status: 400 });
  }

  const sanitize = (questions: Question[]) =>
    questions.map(({ id, question, options, subTopic }) => ({
      id,
      question,
      options,
      subTopic,
    }));

  if (!isSupabaseConfigured()) {
    const demoTest = findDemoTestBySlug(slug);
    if (!demoTest || !demoTest.is_published) {
      return NextResponse.json({ error: "Test not found." }, { status: 404 });
    }
    return NextResponse.json({
      test: {
        id: demoTest.id,
        slug: demoTest.slug,
        title: demoTest.title,
        topic: demoTest.topic,
        questions: sanitize(demoTest.questions_json),
      },
      isDemo: true,
    });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("tests")
    .select("id, slug, title, topic, questions_json, is_published")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Test not found or unpublished." }, { status: 404 });
  }

  return NextResponse.json({
    test: {
      id: data.id,
      slug: data.slug,
      title: data.title,
      topic: data.topic,
      questions: sanitize((data.questions_json ?? []) as Question[]),
    },
    isDemo: false,
  });
}
