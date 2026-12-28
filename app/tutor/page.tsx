"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bot, Send, Sparkles, User, RotateCcw } from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import type { TutorMessage } from "@/types/learningHub";
import { createId } from "@/lib/utils";

const QUICK_PROMPTS = [
  "Give me a 7-day study plan",
  "Quiz me with 3 practice questions",
  "Explain Quadratic Equations simply",
  "Top interview tips for this topic",
];

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic opacity-90">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function makeWelcomeMessage(initialTopic: string): TutorMessage {
  return {
    id: "welcome",
    role: "assistant",
    provider: "mock",
    timestamp: new Date().toISOString(),
    content: initialTopic
      ? `Hi! I'm your **ParallelLearn AI Tutor**. Let's master **${initialTopic}** together.\n\nAsk me for a 7-day study plan, simple explanation, practice questions, or interview tips!`
      : "Hi! I'm your **ParallelLearn AI Tutor**.\n\nEnter any roadmap skill or school chapter above and ask me for a study plan, simple explanation, quick quiz prompts, or interview tips.\n\nRuns 100% free with a built-in tutor fallback — or add your optional `GEMINI_API_KEY` in `.env.local` for live Gemini responses.",
  };
}

function TutorChatInner() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams.get("topic") ?? "";

  const [topic, setTopic] = useState(initialTopic);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>(() => [
    makeWelcomeMessage(initialTopic),
  ]);

  useEffect(() => {
    setTopic(initialTopic);
    setMessages([makeWelcomeMessage(initialTopic)]);
  }, [initialTopic]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      id: createId("u"),
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          topic: topic.trim() || undefined,
          history: nextHistory.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to get response.");
      }
      setMessages((prev) => [
        ...prev,
        {
          id: createId("a"),
          role: "assistant",
          content: data.reply,
          provider: data.provider,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: createId("e"),
          role: "assistant",
          content:
            err instanceof Error ? err.message : "Could not reach tutor right now.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Free-Tier AI Tutor
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Ask the AI Tutor
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            setMessages((prev) => (prev.length > 0 ? [prev[0]] : prev))
          }
          className="pl-btn-secondary min-h-[38px] self-start px-3 py-1.5 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear Chat
        </button>
      </div>

      {/* Topic Focus Bar */}
      <div className="pl-card p-4">
        <label
          htmlFor="tutor-topic"
          className="block text-xs font-semibold text-slate-700"
        >
          Current Focus Topic / Chapter (Optional)
        </label>
        <input
          id="tutor-topic"
          className="pl-input mt-1.5"
          placeholder="e.g., System Design, React Hooks, Quadratic Equations, Python..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Thread */}
      <div className="pl-card flex flex-col overflow-hidden">
        <div className="min-h-[340px] max-h-[520px] flex-1 overflow-y-auto p-4 space-y-4 sm:p-5">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Bot className="h-4 w-4" />
                  </span>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    isUser
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-800"
                  }`}
                >
                  <div className="whitespace-pre-line">
                    {isUser ? msg.content : renderInlineFormatting(msg.content)}
                  </div>
                  {!isUser && msg.provider && (
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      {msg.provider === "gemini"
                        ? "Gemini Free Tier"
                        : "Built-in Free Tutor"}
                    </p>
                  )}
                </div>
                {isUser && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
                    <User className="h-4 w-4" />
                  </span>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Bot className="h-4 w-4 animate-pulse text-indigo-600" />
              Thinking...
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2 border-t border-slate-200 bg-white p-3"
        >
          <input
            className="pl-input flex-1"
            placeholder="Ask a doubt, concept, or request a study plan..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="pl-btn-primary shrink-0 px-4"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function TutorPage() {
  return (
    <LearningShell>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />}>
        <TutorChatInner />
      </Suspense>
    </LearningShell>
  );
}
