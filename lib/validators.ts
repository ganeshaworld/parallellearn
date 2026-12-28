import { z } from "zod";
import type { Question } from "@/types";
import { createId } from "./utils";

export const questionSchema = z.object({
  id: z.string().min(1),
  question: z.string().trim().min(3, "Question text is required"),
  options: z.tuple([
    z.string().trim().min(1, "Option A is required"),
    z.string().trim().min(1, "Option B is required"),
    z.string().trim().min(1, "Option C is required"),
    z.string().trim().min(1, "Option D is required"),
  ]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  subTopic: z.string().trim().min(1, "Sub-topic is required"),
  explanation: z.string().trim().min(1, "Explanation is required"),
});

export const workspaceSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  mode: z.enum(["institute", "personal"]),
});

export const batchSchema = z.object({
  name: z.string().trim().min(1, "Batch / Subject name is required").max(120),
  subject: z.string().trim().min(1, "Subject is required").max(100),
  grade_level: z.string().trim().max(60).default(""),
});

export const studentSchema = z.object({
  name: z.string().trim().min(1, "Student name is required").max(120),
  roll_no: z.string().trim().max(40).default(""),
  parent_whatsapp: z.string().trim().max(24).default(""),
  batch_id: z.string().nullable().optional(),
});

export const createTestSchema = z.object({
  title: z.string().trim().min(2, "Test title is required").max(160),
  topic: z.string().trim().min(1, "Topic is required").max(120),
  batch_id: z.string().nullable().optional(),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  questions_json: z.array(questionSchema).min(1, "Add at least 1 question"),
  is_published: z.boolean().default(true),
});

export const submissionRequestSchema = z.object({
  testSlug: z.string().trim().min(1),
  studentName: z.string().trim().min(1, "Please enter your name").max(120),
  studentIdentifier: z.string().trim().min(1, "Please enter your roll number or phone").max(60),
  answers: z.record(z.string(), z.number().int().min(0).max(3)),
});

export const aiGenerateRequestSchema = z.object({
  topic: z.string().trim().min(1, "Topic is required").max(120),
  subTopics: z.array(z.string().trim().min(1)).max(12).default([]),
  count: z.number().int().min(1).max(15).default(5),
  gradeLevel: z.string().trim().max(60).optional(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
});

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        result.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parses either a JSON array of questions OR a CSV string with columns:
 * question,optionA,optionB,optionC,optionD,correctIndex,subTopic,explanation
 * (correctIndex accepts 0-3 OR A-D OR 1-4)
 */
export function parseBulkQuestions(raw: string, fallbackSubTopic = "General"): {
  questions: Question[];
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { questions: [], error: "Please paste JSON or CSV content." };
  }

  // Try JSON first
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      const normalized = arr.map((item, idx) => {
        const rawOptions = Array.isArray(item.options) ? item.options : [];
        const rawCorrect = normalizeCorrectIndex(item.correctIndex ?? item.answer ?? 0);
        return {
          id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : createId(`q${idx + 1}`),
          question: String(item.question ?? ""),
          options: [
            String(rawOptions[0] ?? ""),
            String(rawOptions[1] ?? ""),
            String(rawOptions[2] ?? ""),
            String(rawOptions[3] ?? ""),
          ] as [string, string, string, string],
          correctIndex: rawCorrect,
          subTopic: String(item.subTopic ?? item.sub_topic ?? fallbackSubTopic).trim() || fallbackSubTopic,
          explanation: String(item.explanation ?? "Review this concept and retry similar problems.").trim(),
        };
      });

      const validated = z.array(questionSchema).min(1).safeParse(normalized);
      if (!validated.success) {
        return {
          questions: [],
          error: `JSON validation failed: ${validated.error.issues[0]?.message ?? "Check question fields."}`,
        };
      }
      return { questions: validated.data };
    } catch {
      return { questions: [], error: "Invalid JSON syntax. Please verify brackets, quotes, and commas." };
    }
  }

  // Otherwise parse CSV
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { questions: [], error: "No rows found in CSV." };
  }

  const firstLower = lines[0].toLowerCase();
  const startIndex = firstLower.includes("question") && firstLower.includes("option") ? 1 : 0;
  const rows: Question[] = [];

  for (let i = startIndex; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 6) {
      return {
        questions: [],
        error: `CSV row ${i + 1} has ${cols.length} columns; expected at least 6: question,optionA,optionB,optionC,optionD,correctIndex[,subTopic,explanation].`,
      };
    }

    const candidate: Question = {
      id: createId(`csv${i + 1}`),
      question: cols[0],
      options: [cols[1], cols[2], cols[3], cols[4]],
      correctIndex: normalizeCorrectIndex(cols[5]),
      subTopic: (cols[6] ?? "").trim() || fallbackSubTopic,
      explanation: (cols[7] ?? "").trim() || "Review this concept and try another practice question.",
    };

    const checked = questionSchema.safeParse(candidate);
    if (!checked.success) {
      return {
        questions: [],
        error: `CSV row ${i + 1}: ${checked.error.issues[0]?.message ?? "Invalid data."}`,
      };
    }
    rows.push(checked.data);
  }

  if (rows.length === 0) {
    return { questions: [], error: "No valid question rows found after the CSV header." };
  }

  return { questions: rows };
}

function normalizeCorrectIndex(value: unknown): 0 | 1 | 2 | 3 {
  if (typeof value === "number") {
    if (value >= 0 && value <= 3) return value as 0 | 1 | 2 | 3;
    if (value >= 1 && value <= 4) return (value - 1) as 0 | 1 | 2 | 3;
    return 0;
  }
  const str = String(value ?? "").trim().toUpperCase();
  if (str === "A" || str === "0") return 0;
  if (str === "B" || str === "1") return 1;
  if (str === "C" || str === "2") return 2;
  if (str === "D" || str === "3") return 3;
  if (str === "4") return 3;
  return 0;
}

/**
 * Parses bulk student CSV/lines in the format:
 * Name, Roll No, Parent WhatsApp
 */
export function parseBulkStudents(raw: string): {
  students: Array<{ name: string; roll_no: string; parent_whatsapp: string }>;
  error?: string;
} {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { students: [], error: "Paste at least one line: Name, Roll No, Parent WhatsApp" };
  }

  const firstLower = lines[0].toLowerCase();
  const start = firstLower.includes("name") && firstLower.includes("roll") ? 1 : 0;
  const parsed: Array<{ name: string; roll_no: string; parent_whatsapp: string }> = [];

  for (let i = start; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (!cols[0]) continue;
    parsed.push({
      name: cols[0].slice(0, 120),
      roll_no: (cols[1] ?? "").slice(0, 40),
      parent_whatsapp: (cols[2] ?? "").replace(/[^\d+]/g, "").slice(0, 24),
    });
  }

  if (parsed.length === 0) {
    return { students: [], error: "Could not read any valid student rows." };
  }
  return { students: parsed };
}
