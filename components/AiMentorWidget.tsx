"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  KeyRound,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { usePortal } from "@/lib/portal-context";
import { answerBasicQuestion } from "@/lib/ai-knowledge";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  mode?: "gemini" | "built-in";
  suggestions?: string[];
}

const STARTER_PROMPTS = [
  "What is PMC Ace?",
  "PM vs Consulting: which should I pick?",
  "Suggest a 4-week study plan",
  "Give me a PM practice drill",
  "Explain MECE & Issue Trees",
  "Explain Flipkart WiRED PPI case",
];

function formatMessageLine(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-plum-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-mist-200/80 px-1 py-0.5 font-mono text-[11px] text-plum-900 dark:bg-plum-800 dark:text-gold-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const INITIAL_WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm **PMC Ace AI Mentor**. Ask me anything about Product Management, Consulting frameworks, Guesstimates, PRDs, Study Plans, or any case study (Zepto, Flipkart, Spotify, Blinkit)!",
  mode: "built-in",
  suggestions: STARTER_PROMPTS.slice(0, 4),
};

function buildGeminiSystemInstruction(activeCaseTitle?: string): string {
  const caseContext = activeCaseTitle
    ? ` The user currently has the "${activeCaseTitle}" case open.`
    : "";
  return (
    "You are PMC Ace AI Mentor, an expert Product Management and Management Consulting interview coach. " +
    "Answer concisely, practically, and in structured bullet points (frameworks like CIRCLES, RICE, MECE, Issue Trees, Profitability, Market Entry, Guesstimates, PRDs, RCA, Finance ratios). " +
    "Whenever helpful, provide concrete Indian market examples (Zepto, Flipkart, Blinkit, Spotify India, Razorpay, Zomato) and end with 1 actionable next step." +
    caseContext
  );
}

async function queryGeminiLive(
  apiKey: string,
  history: ChatMessage[],
  userQuestion: string,
  activeCaseTitle?: string
): Promise<string> {
  const recentTurns = history
    .filter((m) => m.id !== "welcome")
    .slice(-8)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    }));

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey.trim(),
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildGeminiSystemInstruction(activeCaseTitle) }],
        },
        contents: [
          ...recentTurns,
          { role: "user", parts: [{ text: userQuestion }] },
        ],
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 700,
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 120)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text || "")
    .join("")
    .trim();

  if (!text) {
    throw new Error("Empty response from Gemini");
  }
  return text;
}

export function AiMentorWidget() {
  const { aiOpen, setAiOpen, aiPromptRequest, activeCase, activeEvent, queryOpen, searchOpen } = usePortal();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [customApiKey, setCustomApiKey] = useState("");
  const lastConsumedPromptId = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, aiOpen, loading]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    const apiKey = customApiKey.trim();
    const priorAssistantTexts = messages
      .filter((m) => m.role === "assistant")
      .map((m) => m.text);

    if (apiKey) {
      try {
        const aiText = await queryGeminiLive(
          apiKey,
          messages,
          trimmed,
          activeCase?.title
        );
        const botMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: aiText,
          mode: "gemini",
          suggestions: [
            "Give me a follow-up drill on this",
            "How would I summarize this in an interview?",
          ],
        };
        setMessages((prev) => [...prev, botMsg]);
        setLoading(false);
        return;
      } catch {
        const fallback = answerBasicQuestion(trimmed, priorAssistantTexts);
        const botMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: `*Note: Could not reach Gemini with that key — answered using built-in PMC Ace Mentor instead.*\n\n${fallback.answer}`,
          mode: "built-in",
          suggestions: fallback.suggestions,
        };
        setMessages((prev) => [...prev, botMsg]);
        setLoading(false);
        return;
      }
    }

    setTimeout(() => {
      const reply = answerBasicQuestion(trimmed, priorAssistantTexts);
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: reply.answer,
        mode: "built-in",
        suggestions: reply.suggestions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
    }, 150);
  };

  useEffect(() => {
    if (
      aiOpen &&
      aiPromptRequest &&
      aiPromptRequest.id !== lastConsumedPromptId.current
    ) {
      lastConsumedPromptId.current = aiPromptRequest.id;
      sendQuestion(aiPromptRequest.prompt);
    }
  }, [aiOpen, aiPromptRequest]);

  const anyModalOpen = Boolean(activeCase || activeEvent || queryOpen || searchOpen);

  return (
    <>
      {/* Floating Launch Button */}
      {!aiOpen && !anyModalOpen && (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border-2 border-gold-400 bg-plum-800 px-3.5 py-2.5 text-xs font-bold text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-plum-700"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-plum-950">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <span>Ask PMC Ace AI</span>
        </button>
      )}

      {/* Expandable Chat Drawer */}
      {aiOpen && (
        <div className="fixed bottom-4 right-4 z-50 flex h-[540px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190818]">
          {/* Header */}
          <div className="bg-plum-hero flex items-center justify-between px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-plum-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold">
                  PMC Ace AI Mentor
                </h3>
                <p className="text-[11px] text-mist-200">
                  {customApiKey.trim()
                    ? "Gemini AI (Live Key Active)"
                    : "Smart Mentor + Optional Gemini"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_WELCOME])}
                className="rounded-lg p-1.5 text-mist-200 transition hover:bg-white/10 hover:text-gold-300"
                title="Reset chat"
                aria-label="Reset chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowKeyConfig((v) => !v)}
                className="rounded-lg p-1.5 text-mist-200 transition hover:bg-white/10 hover:text-gold-300"
                title="Optional: Connect Gemini API Key"
                aria-label="Configure optional Gemini API Key"
              >
                <KeyRound className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                className="rounded-lg p-1.5 text-mist-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Close AI Mentor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Optional API Key Bar */}
          {showKeyConfig && (
            <div className="border-b border-mist-200 bg-mist-50 px-3.5 py-2.5 text-xs dark:border-plum-800 dark:bg-plum-950">
              <p className="font-semibold text-plum-900 dark:text-gold-300">
                Optional Gemini API Key
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-mist-300">
                Built-in AI handles PM/Consulting Q&amp;A, all 24 cases, drills &amp; study plans offline! Paste a Gemini key below for live open-ended replies.
              </p>
              <input
                type="password"
                value={customApiKey}
                onChange={(e) => setCustomApiKey(e.target.value)}
                placeholder="AIza... (kept in browser memory only)"
                className="mt-2 w-full rounded-lg border border-mist-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900 dark:text-white"
              />
            </div>
          )}

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-mist-50/70 p-3.5 dark:bg-[#130612]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-plum-800 text-white"
                      : "border border-mist-300/80 bg-white text-slate-700 dark:border-plum-800 dark:bg-[#220d21] dark:text-mist-100"
                  }`}
                >
                  {msg.role === "assistant" && msg.mode && (
                    <div className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                      <Sparkles className="h-3 w-3" />
                      {msg.mode === "gemini"
                        ? "Gemini Live"
                        : "PMC Ace Mentor"}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {msg.text.split("\n").map((line, i) => (
                      <p key={i}>{formatMessageLine(line)}</p>
                    ))}
                  </div>
                </div>

                {/* Follow-up suggestions */}
                {msg.role === "assistant" &&
                  msg.suggestions &&
                  msg.suggestions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => sendQuestion(s)}
                          className="rounded-full border border-mist-300 bg-white px-2.5 py-1 text-[11px] font-medium text-plum-800 transition hover:border-gold-500 hover:bg-gold-50 dark:border-plum-700 dark:bg-plum-900/60 dark:text-mist-200"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-mist-300 bg-white px-3.5 py-2 text-xs text-slate-600 dark:border-plum-800 dark:bg-plum-900 dark:text-mist-200">
                <span className="h-2 w-2 animate-bounce rounded-full bg-gold-500" />
                Thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-mist-200 bg-white p-3 dark:border-plum-800 dark:bg-[#190818]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about RICE, MECE, PRDs, casebooks..."
              className="flex-1 rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/70 dark:text-white"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-plum-950 transition hover:bg-gold-400 disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
