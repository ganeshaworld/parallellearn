/**
 * ParallelLearn AI Tutor Adapter
 * ------------------------------
 * Uses optional server-side GEMINI_API_KEY (Free Tier) when configured,
 * otherwise runs a zero-cost rule-based tutor covering roadmaps, study plans,
 * interview prep, and Class 10 Maths / CS foundations.
 */
export interface TutorInput {
  message: string;
  topic?: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface TutorResult {
  reply: string;
  provider: "gemini" | "mock";
}

function buildRuleBasedTutorReply(input: TutorInput): string {
  const q = input.message.toLowerCase();
  const topic = input.topic?.trim() || "your chosen topic";

  if (q.includes("study plan") || q.includes("7-day") || q.includes("schedule") || q.includes("week")) {
    return [
      `Here is a practical 7-day study plan for **${topic}**:`,
      "",
      "- **Day 1:** Read core fundamentals & write a 1-page cheat sheet of definitions.",
      "- **Day 2:** Watch 1–2 short explainer videos and solve 5 beginner examples.",
      "- **Day 3:** Focus on the trickiest sub-topics and note every mistake.",
      "- **Day 4:** Build a mini hands-on project or solve 10 mixed word problems.",
      "- **Day 5:** Take the **3-Min Skill Check** (`/diagnostic`) and flag weak sub-topics.",
      "- **Day 6:** Review your weak areas, official docs, and best-practice checklists in `/guides`.",
      "- **Day 7:** Check your weekly streak & export your Proof Portfolio (`/portfolio`)!",
    ].join("\n");
  }

  if (q.includes("quiz") || q.includes("mcq") || q.includes("practice question")) {
    return [
      `Here are 3 quick practice prompts on **${topic}**:`,
      "",
      `1. **Concept Check:** Define the single most important rule or principle of ${topic} in your own words.`,
      `2. **Application:** Where is ${topic} used in a real-world project or exam problem, and what breaks if you miss a constraint?`,
      `3. **Debugging / Edge Case:** Name one common mistake beginners make with ${topic} and how to verify the right answer.`,
      "",
      "Want to check your level? Head to **Skill Check** (`/diagnostic`) or track milestones in **My Tracker** (`/tracker`)!",
    ].join("\n");
  }

  if (q.includes("interview")) {
    return [
      `Key interview tips for **${topic}**:`,
      "",
      "1. **Lead with the trade-off:** Mention *why* you'd choose one approach over another (simplicity vs scale, speed vs memory).",
      "2. **Walk through an example:** Concrete inputs/outputs beat abstract definitions every time.",
      "3. **Cover edge cases:** Empty inputs, concurrency, failure retries, and security checks.",
      "",
      "Visit **Guides → Interview Q&A** (`/guides`) to practice flashcards with expandable model answers!",
    ].join("\n");
  }

  if (q.includes("quadratic") || q.includes("discriminant")) {
    return [
      "**Quadratic Equations Quick Refresher:**",
      "",
      "- Standard form: `ax^2 + bx + c = 0` (`a != 0`)",
      "- Discriminant: `D = b^2 - 4ac`",
      "  - `D > 0` → Two distinct real roots",
      "  - `D = 0` → Two equal real roots",
      "  - `D < 0` → No real roots",
      "- Quadratic Formula: `x = (-b ± sqrt(D)) / (2a)`",
      "- Sum of roots = `-b/a`, Product of roots = `c/a`",
      "",
      "Practice live at `/test/quadratic-equations-demo`!",
    ].join("\n");
  }

  if (q.includes("linear") || q.includes("substitution") || q.includes("elimination")) {
    return [
      "**Pair of Linear Equations Quick Refresher:**",
      "",
      "For `a1x + b1y + c1 = 0` and `a2x + b2y + c2 = 0`:",
      "- `a1/a2 != b1/b2` → Intersecting lines (1 unique solution)",
      "- `a1/a2 = b1/b2 = c1/c2` → Coincident lines (infinitely many solutions)",
      "- `a1/a2 = b1/b2 != c1/c2` → Parallel lines (no solution)",
      "",
      "Practice live at `/test/linear-equations-demo`!",
    ].join("\n");
  }

  return [
    `Great question about **${topic}**!`,
    "",
    "*(Running in Free Built-In Tutor mode — add an optional free `GEMINI_API_KEY` in `.env.local` for live generative replies.)*",
    "",
    "Here is the fastest way to master this right now:",
    `- **Break it down:** List 3 sub-topics inside **${topic}** and check off what you already know inside **Roadmaps** (\`/roadmaps\`).`,
    "- **Practice actively:** Try asking me for a **\"7-day study plan\"**, **\"3 quiz questions\"**, or **\"interview tips\"**.",
    "- **Verify mastery:** Run the 3-minute **Skill Check** (`/diagnostic`) and log your progress inside `/tracker`.",
  ].join("\n");
}

export async function generateTutorReply(input: TutorInput): Promise<TutorResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey.includes("your-gemini")) {
    return { reply: buildRuleBasedTutorReply(input), provider: "mock" };
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const systemPrompt = [
      "You are ParallelLearn AI Tutor, a friendly, concise tutor for Indian students (Class 10–12, JEE/NEET) and software developers learning from roadmap.sh-style paths.",
      input.topic ? `Current focus topic: ${input.topic}.` : "",
      "Keep explanations crisp, structured with short bullets, accurate, and easy to read on a phone screen.",
    ]
      .filter(Boolean)
      .join(" ");

    const contents = [
      ...input.history.slice(-8).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      { role: "user", parts: [{ text: input.message }] },
    ];

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.5, maxOutputTokens: 700 },
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      return { reply: buildRuleBasedTutorReply(input), provider: "mock" };
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return { reply: buildRuleBasedTutorReply(input), provider: "mock" };
    }

    return { reply, provider: "gemini" };
  } catch {
    return { reply: buildRuleBasedTutorReply(input), provider: "mock" };
  }
}
