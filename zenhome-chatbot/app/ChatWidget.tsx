"use client";

import { useState } from "react";
import {
  about,
  booking,
  contact,
  fallback,
  howItWorks,
  serviceArea,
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

type BotResult = {
  text: string;
  quickReplies: string[];
  mode: Mode;
};

const STARTER_QUICK_REPLIES = [
  "What does ZenHome do?",
  "What services do you offer?",
  "How do I book?",
  "Contact info",
];

const CATEGORY_QUICK_REPLIES = serviceCategories.map((c) => c.label);
const CATEGORY_QUICK_REPLIES_WITH_BOOK = [...CATEGORY_QUICK_REPLIES, "Book now"];

const GREETING_TEXT = `${about.summary} Ask about our services, how it works, or how to book.`;

function hasAny(text: string, keywords: string[]): boolean {
  return keywords.some((keyword) => {
    if (keyword.includes(" ")) return text.includes(keyword);
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`).test(text);
  });
}

function matchCategory(text: string): ServiceCategory | undefined {
  return serviceCategories.find((category) =>
    hasAny(text, [category.label.toLowerCase(), category.key])
  );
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

function getBotResponse(input: string, mode: Mode): BotResult {
  const text = input.toLowerCase();

  if (mode === "category") {
    const category = matchCategory(text);
    if (category) {
      return {
        text: formatCategoryListing(category),
        quickReplies: CATEGORY_QUICK_REPLIES_WITH_BOOK,
        mode: "category",
      };
    }
  }

  if (hasAny(text, ["hi", "hello", "hey"])) {
    return { text: GREETING_TEXT, quickReplies: STARTER_QUICK_REPLIES, mode: "idle" };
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
    return { text: about.summary, quickReplies: STARTER_QUICK_REPLIES, mode: "idle" };
  }

  if (hasAny(text, ["service", "services", "offer", "what do you do"])) {
    return {
      text: "ZenHome covers a lot of ground - what kind of project are you thinking about?",
      quickReplies: CATEGORY_QUICK_REPLIES,
      mode: "category",
    };
  }

  if (hasAny(text, ["how it works", "how does it work", "process"])) {
    return {
      text: "Here's how it works:\n" + howItWorks.map((step, i) => `${i + 1}. ${step}`).join("\n"),
      quickReplies: STARTER_QUICK_REPLIES,
      mode: "idle",
    };
  }

  if (hasAny(text, ["book", "schedule", "appointment", "consult"])) {
    return { text: booking.cta, quickReplies: STARTER_QUICK_REPLIES, mode: "idle" };
  }

  if (hasAny(text, ["contact", "phone", "call", "text", "number", "reach"])) {
    return {
      text: `You can reach us at ${contact.phone} — call or text, we usually respond in under a minute.`,
      quickReplies: STARTER_QUICK_REPLIES,
      mode: "idle",
    };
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
    return {
      text: `${trust.rating}. Licensed: ${trust.licenses.join(", ")}.`,
      quickReplies: STARTER_QUICK_REPLIES,
      mode: "idle",
    };
  }

  if (hasAny(text, ["area", "where", "location", "serve", "zip"])) {
    return {
      text: `We serve ${serviceArea.states.join(" and ")} — including ${serviceArea.cities.join(
        ", "
      )} — and we're ${serviceArea.note.toLowerCase()}`,
      quickReplies: STARTER_QUICK_REPLIES,
      mode: "idle",
    };
  }

  return { text: fallback.message, quickReplies: STARTER_QUICK_REPLIES, mode: "idle" };
}

let nextId = 1;

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId++, role: "bot", text: GREETING_TEXT },
  ]);
  const [quickReplies, setQuickReplies] = useState<string[]>(STARTER_QUICK_REPLIES);
  const [mode, setMode] = useState<Mode>("idle");
  const [input, setInput] = useState("");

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

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="flex h-[28rem] w-80 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between bg-zinc-900 px-4 py-3 dark:bg-zinc-800">
            <span className="font-semibold text-white">ZenHome Assistant</span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-zinc-300 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-sm ${
                    message.role === "user"
                      ? "bg-zinc-900 text-white dark:bg-zinc-700"
                      : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          {quickReplies.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-zinc-200 p-2 dark:border-zinc-800">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSend}
            className="flex gap-2 border-t border-zinc-200 p-2 dark:border-zinc-800"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Message"
              className="flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen((open) => !open)}
        className="rounded-full bg-zinc-900 px-5 py-3 font-medium text-white shadow-lg hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600"
      >
        {isOpen ? "Close chat" : "Chat with us"}
      </button>
    </div>
  );
}
