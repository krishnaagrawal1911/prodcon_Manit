"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  ExternalLink,
  FileText,
  KeyRound,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { usePortal } from "@/lib/portal-context";

interface ChatResource {
  id: string;
  name: string;
  url: string;
  folderName: string;
  fileType: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  mode?: "gemini" | "built-in";
  resources?: ChatResource[];
  suggestions?: string[];
}

const STARTER_PROMPTS = [
  "What is ProdCon MANIT?",
  "PM vs Consulting: which should I pick?",
  "Explain MECE & Issue Trees",
  "How do I write a PRD?",
  "How to approach guesstimates?",
  "Recommend beginner casebooks",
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

export function AiMentorWidget() {
  const { aiOpen, setAiOpen, aiInitialPrompt, activeCase, activeEvent, joinOpen, searchOpen } = usePortal();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm **ProdCon AI Mentor** for MANIT Bhopal. Ask me basic questions on Product Management, Consulting frameworks, Guesstimates, PRDs, or finding the right PDF in our 97-file Drive library!",
      mode: "built-in",
      suggestions: STARTER_PROMPTS.slice(0, 4),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [customApiKey, setCustomApiKey] = useState("");
  const lastConsumedPrompt = useRef<string | null>(null);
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
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          previousInteractionId: interactionId ?? undefined,
          apiKey: customApiKey.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (data.interactionId) setInteractionId(data.interactionId);

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text:
          data.answer ||
          "Sorry, I could not generate an answer. Please try rephrasing your question.",
        mode: data.mode,
        resources: data.resources || [],
        suggestions: data.suggestions || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Network error reaching the AI mentor endpoint. Please check your local server.",
          mode: "built-in",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (aiOpen && aiInitialPrompt && aiInitialPrompt !== lastConsumedPrompt.current) {
      lastConsumedPrompt.current = aiInitialPrompt;
      sendQuestion(aiInitialPrompt);
    }
  }, [aiOpen, aiInitialPrompt]);

  const anyModalOpen = Boolean(activeCase || activeEvent || joinOpen || searchOpen);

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
          <span>Ask ProdCon AI</span>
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
                  ProdCon AI Mentor
                </h3>
                <p className="text-[11px] text-mist-200">
                  {customApiKey.trim()
                    ? "Gemini 4 Hydrogen (Key Active)"
                    : "Smart Club Mentor + Gemini Ready"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowKeyConfig((v) => !v)}
                className="rounded-lg p-1.5 text-mist-200 transition hover:bg-white/10 hover:text-gold-300"
                title="Optional: Connect Gemini API Key"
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
                Optional Gemini 4 Hydrogen API Key
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-mist-300">
                Works out-of-the-box for basic Q&amp;A! Add a{" "}
                <code>GEMINI_API_KEY</code> in <code>.env.local</code> or paste
                a session key below for open-ended Gemini 4 Hydrogen replies.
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
                        ? "Gemini 4 Hydrogen"
                        : "ProdCon Mentor"}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {msg.text.split("\n").map((line, i) => (
                      <p key={i}>{formatMessageLine(line)}</p>
                    ))}
                  </div>

                  {/* Recommended Drive PDFs */}
                  {msg.resources && msg.resources.length > 0 && (
                    <div className="mt-2.5 space-y-1.5 border-t border-mist-200 pt-2 dark:border-plum-800">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-plum-700 dark:text-gold-400">
                        Recommended ProdCon Drive Files
                      </p>
                      {msg.resources.map((res) => (
                        <a
                          key={res.id}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 rounded-lg border border-mist-200 bg-mist-50 px-2.5 py-1.5 text-[11px] font-medium text-plum-900 transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/60 dark:text-mist-100"
                        >
                          <span className="flex min-w-0 items-center gap-1.5 truncate">
                            <FileText className="h-3.5 w-3.5 shrink-0 text-gold-600 dark:text-gold-400" />
                            <span className="truncate">{res.name}</span>
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                        </a>
                      ))}
                    </div>
                  )}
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
