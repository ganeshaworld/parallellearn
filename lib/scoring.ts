import type { Question, Submission } from "@/types";

export interface ScoreResult {
  score: number;
  totalQuestions: number;
  weakTopics: string[];
  strongTopics: string[];
  subTopicBreakdown: Array<{
    subTopic: string;
    correct: number;
    total: number;
    accuracy: number;
    status: "strong" | "weak";
  }>;
}

/**
 * Deterministically grades a quiz attempt and classifies sub-topics.
 * Threshold: >= 65% accuracy => Strong Topic; < 65% => Weak Topic (Needs practice).
 */
export function evaluateAttempt(
  questions: Question[],
  answers: Record<string, number>
): ScoreResult {
  let score = 0;
  const stats = new Map<string, { correct: number; total: number }>();

  for (const q of questions) {
    const topic = q.subTopic?.trim() || "General";
    const entry = stats.get(topic) ?? { correct: 0, total: 0 };
    entry.total += 1;

    const chosen = answers[q.id];
    if (typeof chosen === "number" && chosen === q.correctIndex) {
      score += 1;
      entry.correct += 1;
    }

    stats.set(topic, entry);
  }

  const weakTopics: string[] = [];
  const strongTopics: string[] = [];
  const subTopicBreakdown: ScoreResult["subTopicBreakdown"] = [];

  for (const [subTopic, { correct, total }] of stats.entries()) {
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const status = accuracy >= 65 ? "strong" : "weak";
    if (status === "strong") {
      strongTopics.push(subTopic);
    } else {
      weakTopics.push(subTopic);
    }
    subTopicBreakdown.push({ subTopic, correct, total, accuracy, status });
  }

  subTopicBreakdown.sort((a, b) => a.accuracy - b.accuracy);

  return {
    score,
    totalQuestions: questions.length,
    weakTopics,
    strongTopics,
    subTopicBreakdown,
  };
}

/**
 * Aggregates the most frequently missed sub-topics across submissions.
 */
export function aggregateWeakTopics(
  submissions: Submission[],
  limit = 6
): Array<{ topic: string; count: number; percent: number }> {
  if (submissions.length === 0) return [];
  const counts = new Map<string, number>();

  for (const sub of submissions) {
    const uniqueWeak = new Set(sub.weak_topics ?? []);
    for (const topic of uniqueWeak) {
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([topic, count]) => ({
      topic,
      count,
      percent: Math.round((count / submissions.length) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
