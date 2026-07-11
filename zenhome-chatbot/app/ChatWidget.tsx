"use client";

import { useEffect, useRef, useState } from "react";
import {
  about,
  booking,
  contact,
  fallback,
  howItWorks,
  serviceAreaMessage,
  serviceCategories,
  trust,
  type ServiceCategory,
} from "@/lib/content";

type Message = {
  id: number;
  role: "user" | "bot";
  text: string;
};

type Mode = "idle" | "category";
type CategoryStep = "list" | "detail";

type BotResult = {
  text: string;
  quickReplies: string[];
  mode: Mode;
  categoryStep: CategoryStep | null;
};

const STARTER_QUICK_REPLIES = [
  "What does ZenHome do?",
  "What services do you offer?",
  "Where do you serve?",
  "How do I book?",
  "Contact info",
];

const CATEGORY_QUICK_REPLIES = serviceCategories.map((c) => c.label);
const CATEGORY_QUICK_REPLIES_WITH_BOOK = [...CATEGORY_QUICK_REPLIES, "Book now"];

const SERVICES_PROMPT =
  "ZenHome covers a lot of ground - what kind of project are you thinking about?";

const GREETING_TEXT = `${about.summary} Ask about our services, how it works, or how to book.`;

function idleResult(text: string, quickReplies: string[] = STARTER_QUICK_REPLIES): BotResult {
  return { text, quickReplies, mode: "idle", categoryStep: null };
}

function fallbackResult(): BotResult {
  return idleResult(fallback.message);
}

function levenshtein(a: string, b: string): number {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  let curr = new Array<number>(b.length + 1);

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    [prev, curr] = [curr, prev];
  }

  return prev[b.length];
}

function maxEditDistance(word: string): number {
  if (word.length <= 3) return 0;
  if (word.length <= 5) return 1;
  return 2;
}

function wordsMatchFuzzy(word: string, keyword: string): boolean {
  if (word === keyword) return true;
  const limit = maxEditDistance(keyword);
  if (limit === 0) return false;
  return levenshtein(word, keyword) <= limit;
}

function hasAny(text: string, keywords: string[]): boolean {
  const words = text.split(/\W+/).filter(Boolean);

  return keywords.some((keyword) => {
    if (keyword.includes(" ")) {
      return text.includes(keyword);
    }

    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`\\b${escaped}\\b`).test(text)) return true;

    return words.some((word) => wordsMatchFuzzy(word, keyword));
  });
}

function matchCategory(text: string): ServiceCategory | undefined {
  return serviceCategories.find((category) => {
    const identifiers = [category.label.toLowerCase(), category.key, category.key.replace(/-/g, " ")];
    return identifiers.some((identifier) => hasAny(text, [identifier]));
  });
}

function formatCategoryListing(category: ServiceCategory): string {
  const lines = category.services.map(
    (service) =>
      `• ${service.name} — ${service.priceRange} (${service.duration})\n   ${service.description}`
  );
  return (
    `${category.label}: ${category.blurb}\n\n` +
    lines.join("\n\n") +
    "\n\nWant to see another category, or ready to book?"
  );
}

function matchesNonCategoryIntent(text: string): boolean {
  if (hasAny(text, ["hi", "hello", "hey"])) return true;

  if (
    hasAny(text, [
      "zenhome do",
      "is zenhome",
      "purpose of zenhome",
      "who are you",
      "about zenhome",
    ])
  ) {
    return true;
  }

  if (hasAny(text, ["service", "services", "offer", "what do you do"])) return true;
  if (hasAny(text, ["how it works", "how does it work", "process"])) return true;
  if (hasAny(text, ["book", "schedule", "appointment", "consult"])) return true;
  if (hasAny(text, ["contact", "phone", "call", "text", "number", "reach"])) return true;

  if (
    hasAny(text, [
      "review",
      "reviews",
      "rating",
      "ratings",
      "license",
      "licensed",
      "insured",
      "trust",
    ])
  ) {
    return true;
  }

  if (hasAny(text, ["area", "where", "location", "serve", "zip"])) return true;

  return false;
}

function getBotResponse(input: string, mode: Mode): BotResult {
  const text = input.toLowerCase();

  if (mode === "category") {
    const category = matchCategory(text);
    if (category) {
      return {
        text: formatCategoryListing(category),
        quickReplies: CATEGORY_QUICK_REPLIES_WITH_BOOK,
        mode: "category",
        categoryStep: "detail",
      };
    }

    if (!matchesNonCategoryIntent(text)) {
      return fallbackResult();
    }
  }

  if (hasAny(text, ["hi", "hello", "hey"])) {
    return idleResult(GREETING_TEXT);
  }

  if (
    hasAny(text, [
      "zenhome do",
      "is zenhome",
      "purpose of zenhome",
      "who are you",
      "about zenhome",
    ])
  ) {
    return idleResult(about.summary);
  }

  if (hasAny(text, ["service", "services", "offer", "what do you do"])) {
    return {
      text: SERVICES_PROMPT,
      quickReplies: CATEGORY_QUICK_REPLIES,
      mode: "category",
      categoryStep: "list",
    };
  }

  if (hasAny(text, ["how it works", "how does it work", "process"])) {
    return idleResult(
      "Here's how it works:\n" + howItWorks.map((step, i) => `${i + 1}. ${step}`).join("\n")
    );
  }

  if (hasAny(text, ["book", "schedule", "appointment", "consult"])) {
    return idleResult(booking.cta);
  }

  if (hasAny(text, ["contact", "phone", "call", "text", "number", "reach"])) {
    return idleResult(
      `You can reach us at ${contact.phone} — call or text, we usually respond in under a minute.`
    );
  }

  if (
    hasAny(text, [
      "review",
      "reviews",
      "rating",
      "ratings",
      "license",
      "licensed",
      "insured",
      "trust",
    ])
  ) {
    return idleResult(`${trust.rating}. Licensed: ${trust.licenses.join(", ")}.`);
  }

  if (hasAny(text, ["area", "where", "location", "serve", "zip"])) {
    return idleResult(serviceAreaMessage);
  }

  return fallbackResult();
}

let nextId = 1;

export default function ChatWidget() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId++, role: "bot", text: GREETING_TEXT },
  ]);
  const [quickReplies, setQuickReplies] = useState<string[]>(STARTER_QUICK_REPLIES);
  const [mode, setMode] = useState<Mode>("idle");
  const [input, setInput] = useState("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMessage: Message = { id: nextId++, role: "user", text: trimmed };
    const result = getBotResponse(trimmed, mode);
    const botMessage: Message = { id: nextId++, role: "bot", text: result.text };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setQuickReplies(result.quickReplies);
    setMode(result.mode);
    setInput("");
  }

  function handleBack() {
    if (mode !== "category") return;

    setMode("idle");
    setQuickReplies(STARTER_QUICK_REPLIES);
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  const showBackButton = mode === "category";

  return (
    <div className="flex h-dvh min-h-0 w-full flex-col bg-white dark:bg-zinc-900">
      <header className="flex shrink-0 items-center bg-zinc-900 px-[max(1rem,env(safe-area-inset-left))] pb-4 pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] dark:bg-zinc-800">
        <span className="text-base font-semibold text-white sm:text-lg">ZenHome Assistant</span>
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-y-contain px-[max(1rem,env(safe-area-inset-left))] py-4 pr-[max(1rem,env(safe-area-inset-right))] sm:space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <p
              className={`max-w-[90%] whitespace-pre-line break-words rounded-2xl px-4 py-3 text-base leading-relaxed sm:max-w-[85%] md:max-w-[80%] lg:max-w-[75%] ${
                message.role === "user"
                  ? "bg-zinc-900 text-white dark:bg-zinc-700"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
              }`}
            >
              {message.text}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {(showBackButton || quickReplies.length > 0) && (
        <div className="flex max-h-[40dvh] shrink-0 flex-col gap-2 overflow-y-auto overscroll-y-contain border-t border-zinc-200 p-3 pb-0 dark:border-zinc-800 sm:max-h-none">
          {showBackButton && (
            <button
              type="button"
              onClick={handleBack}
              className="min-h-11 self-start rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 active:bg-zinc-200 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:active:bg-zinc-700"
            >
              ← Back
            </button>
          )}
          {quickReplies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(reply)}
                  className="min-h-11 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 active:bg-zinc-200 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:active:bg-zinc-700"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <form
        onSubmit={handleSend}
        className="flex shrink-0 gap-2 border-t border-zinc-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] dark:border-zinc-800"
      >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            aria-label="Message"
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-zinc-300 bg-transparent px-4 py-2 text-base text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-xl bg-zinc-900 px-4 py-2 text-base font-medium text-white hover:bg-zinc-700 active:bg-zinc-800 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:active:bg-zinc-500"
          >
            Send
        </button>
      </form>
    </div>
  );
}
