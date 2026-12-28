import { z } from "zod";
import type { GenerateQuestionsInput, GenerateQuestionsResult, Question } from "@/types";
import { LINEAR_QUESTIONS, QUADRATIC_QUESTIONS } from "./demoData";
import { questionSchema } from "./validators";
import { createId } from "./utils";

/**
 * ParallelLearn AI Adapter Layer
 * ------------------------------
 * Decouples all question generation and future AI workflows from UI and database code.
 *
 * Current Free MVP providers:
 *   1. GeminiFreeTierProvider — uses optional server-side GEMINI_API_KEY (free tier).
 *   2. MockRuleBasedProvider  — zero-cost curated question bank + editable template fallback.
 *
 * Future swap-in extension points (no UI/DB rewrite required):
 *   - extractQuestionsFromPdf(fileBuffer): Promise<Question[]>
 *   - generateAdaptiveWeakTopicQuiz(weakTopics, history): Promise<Question[]>
 *   - dispatchAutomatedWhatsAppWebhook(payload): Promise<void>
 */
export interface AIProvider {
  readonly id: "gemini" | "mock";
  generateQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsResult>;
}

const RULE_BASED_BANK: Array<{ keywords: string[]; questions: Question[] }> = [
  {
    keywords: ["quadratic", "discriminant", "roots", "factorization"],
    questions: QUADRATIC_QUESTIONS,
  },
  {
    keywords: ["linear", "substitution", "elimination", "two variables"],
    questions: LINEAR_QUESTIONS,
  },
  {
    keywords: ["trigonometry", "sin", "cos", "tan", "trig"],
    questions: [
      {
        id: "t1",
        question: "What is the exact value of sin(30 deg) + cos(60 deg)?",
        options: ["1/2", "1", "sqrt(3)/2", "0"],
        correctIndex: 1,
        subTopic: "Trigonometric Ratios",
        explanation: "sin(30 deg) = 1/2 and cos(60 deg) = 1/2. Their sum is 1/2 + 1/2 = 1.",
      },
      {
        id: "t2",
        question: "Which identity is true for all acute angles theta?",
        options: [
          "sin^2(theta) - cos^2(theta) = 1",
          "sin^2(theta) + cos^2(theta) = 1",
          "1 + sin^2(theta) = cos^2(theta)",
          "tan^2(theta) + 1 = cos^2(theta)",
        ],
        correctIndex: 1,
        subTopic: "Trigonometric Identities",
        explanation: "The fundamental Pythagorean identity is sin^2(theta) + cos^2(theta) = 1.",
      },
      {
        id: "t3",
        question: "If tan(A) = 1, where A is an acute angle, what is the measure of angle A?",
        options: ["30 deg", "45 deg", "60 deg", "90 deg"],
        correctIndex: 1,
        subTopic: "Standard Angles",
        explanation: "tan(45 deg) = sin(45 deg)/cos(45 deg) = 1.",
      },
      {
        id: "t4",
        question: "In a right triangle with hypotenuse 10 and opposite side 6, what is sin(theta)?",
        options: ["3/5", "4/5", "3/4", "5/3"],
        correctIndex: 0,
        subTopic: "Trigonometric Ratios",
        explanation: "sin(theta) = Opposite / Hypotenuse = 6/10 = 3/5.",
      },
    ],
  },
  {
    keywords: ["electricity", "ohm", "current", "voltage", "resistance", "circuit"],
    questions: [
      {
        id: "e1",
        question: "According to Ohm's Law, the relationship between V, I, and R is:",
        options: ["V = I / R", "V = I * R", "I = V * R", "R = V * I"],
        correctIndex: 1,
        subTopic: "Ohm's Law",
        explanation: "At constant temperature, potential difference V = I * R.",
      },
      {
        id: "e2",
        question: "Two 6 ohm resistors are connected in parallel. What is the equivalent resistance?",
        options: ["12 ohm", "6 ohm", "3 ohm", "1/3 ohm"],
        correctIndex: 2,
        subTopic: "Resistors in Parallel",
        explanation: "1/Req = 1/6 + 1/6 = 2/6 = 1/3, so Req = 3 ohm.",
      },
      {
        id: "e3",
        question: "What is the SI unit of electric power?",
        options: ["Joule", "Watt", "Volt", "Coulomb"],
        correctIndex: 1,
        subTopic: "Electric Power",
        explanation: "Power is energy per unit time (J/s), measured in Watts (W).",
      },
    ],
  },
];

export class MockRuleBasedProvider implements AIProvider {
  readonly id = "mock" as const;

  async generateQuestions(
    input: GenerateQuestionsInput
  ): Promise<GenerateQuestionsResult> {
    const count = Math.max(1, Math.min(15, input.count || 5));
    const searchText = `${input.topic} ${input.subTopics.join(" ")}`.toLowerCase();

    const bankMatch = RULE_BASED_BANK.find((entry) =>
      entry.keywords.some((kw) => searchText.includes(kw))
    );

    const subTopics =
      input.subTopics.length > 0 ? input.subTopics : [`${input.topic} Basics`];

    const questions: Question[] = [];

    if (bankMatch) {
      for (const q of bankMatch.questions) {
        if (questions.length >= count) break;
        questions.push({
          ...q,
          id: createId("mock"),
        });
      }
    }

    // Pad remaining slots with clean editable templates mapped to requested sub-topics
    let templateIdx = questions.length;
    while (questions.length < count) {
      const subTopic = subTopics[templateIdx % subTopics.length];
      const num = questions.length + 1;
      questions.push({
        id: createId("tpl"),
        question: `[Edit me] Question ${num} on ${input.topic} (${subTopic}): Which statement best explains the core rule?`,
        options: [
          `Key concept of ${subTopic} (replace with Option A)`,
          `Common misconception about ${subTopic} (Option B)`,
          `Unrelated statement (Option C)`,
          `Opposite condition (Option D)`,
        ],
        correctIndex: 0,
        subTopic,
        explanation: `Edit this explanation to highlight why Option A is correct for ${subTopic}.`,
      });
      templateIdx++;
    }

    return {
      questions,
      provider: "mock",
      note: bankMatch
        ? "Loaded from ParallelLearn's free rule-based bank. Add GEMINI_API_KEY in .env.local for custom AI-generated questions."
        : "No GEMINI_API_KEY detected. Generated editable templates mapped to your sub-topics.",
    };
  }
}

export class GeminiFreeTierProvider implements AIProvider {
  readonly id = "gemini" as const;
  private readonly apiKey: string;
  private readonly fallback = new MockRuleBasedProvider();

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateQuestions(
    input: GenerateQuestionsInput
  ): Promise<GenerateQuestionsResult> {
    const count = Math.max(1, Math.min(15, input.count || 5));
    const subTopicText =
      input.subTopics.length > 0 ? input.subTopics.join(", ") : `${input.topic} Fundamentals`;

    const prompt = [
      `Create ${count} high-quality multiple choice questions (MCQs) for students.`,
      `Topic: ${input.topic}.`,
      input.gradeLevel ? `Grade / Level: ${input.gradeLevel}.` : "",
      `Sub-topics to cover evenly: ${subTopicText}.`,
      `Difficulty: ${input.difficulty ?? "medium"}.`,
      `Return ONLY a valid JSON array matching this exact schema:`,
      `[{"id":"q1","question":"...","options":["A","B","C","D"],"correctIndex":0,"subTopic":"...","explanation":"..."}]`,
      `Rules: exactly 4 options per question; correctIndex is integer 0, 1, 2, or 3; clear concise explanation; plain ASCII/text math (no broken LaTeX).`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        this.apiKey
      )}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json",
          },
        }),
        signal: AbortSignal.timeout(20000),
      });

      if (!response.ok) {
        const mockRes = await this.fallback.generateQuestions(input);
        return {
          ...mockRes,
          note: `Gemini API returned HTTP ${response.status}. Fell back to free editable template.`,
        };
      }

      const data = (await response.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };

      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();

      const parsedJson = JSON.parse(cleaned);
      const rawArray = Array.isArray(parsedJson) ? parsedJson : parsedJson.questions;
      if (!Array.isArray(rawArray)) {
        throw new Error("Response was not a JSON array");
      }

      const normalized = rawArray.map((item, idx) => ({
        id:
          typeof item?.id === "string" && item.id.trim()
            ? `${item.id.trim()}-${idx}`
            : createId(`ai${idx + 1}`),
        question: String(item?.question ?? "").trim(),
        options: [
          String(item?.options?.[0] ?? ""),
          String(item?.options?.[1] ?? ""),
          String(item?.options?.[2] ?? ""),
          String(item?.options?.[3] ?? ""),
        ] as [string, string, string, string],
        correctIndex:
          item?.correctIndex === 0 ||
          item?.correctIndex === 1 ||
          item?.correctIndex === 2 ||
          item?.correctIndex === 3
            ? item.correctIndex
            : 0,
        subTopic: String(item?.subTopic ?? subTopicText.split(",")[0]).trim(),
        explanation: String(item?.explanation ?? "Review this concept.").trim(),
      }));

      const validated = z.array(questionSchema).min(1).safeParse(normalized);
      if (!validated.success) {
        throw new Error("Gemini output failed schema validation");
      }

      return {
        questions: validated.data.slice(0, count),
        provider: "gemini",
        note: "Generated using Gemini Free Tier API. Please review before publishing.",
      };
    } catch {
      const mockRes = await this.fallback.generateQuestions(input);
      return {
        ...mockRes,
        note: "Could not reach Gemini API right now. Loaded free rule-based template instead.",
      };
    }
  }
}

/**
 * Factory returning the active AI provider.
 * Call this from server routes or server actions so GEMINI_API_KEY stays private.
 */
export function getAIProvider(): AIProvider {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (apiKey && !apiKey.includes("your-gemini")) {
    return new GeminiFreeTierProvider(apiKey);
  }
  return new MockRuleBasedProvider();
}
