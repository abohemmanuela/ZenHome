"use client";

import type { UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { about, fallback } from "@/lib/content";

const STARTER_QUICK_REPLIES = [
  "What does ZenHome do?",
  "What services do you offer?",
  "Where do you serve?",
  "How do I book?",
  "Contact info",
];

const GREETING_TEXT = `${about.summary} Ask about our services, how it works, or how to book.`;
const ERROR_MESSAGE = fallback.message;

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

function toUIMessages(messages: ChatMessage[]): UIMessage[] {
  return messages.map((message) => ({
    id: message.id,
    role: message.role,
    parts: [{ type: "text", text: message.text }],
  }));
}

const BUBBLE_CLASSES =
  "max-w-[90%] break-words rounded-2xl px-4 py-3 text-base leading-relaxed sm:max-w-[85%] md:max-w-[80%] lg:max-w-[75%]";

function AssistantMessage({ text }: { text: string }) {
  return (
    <div className={`${BUBBLE_CLASSES} bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
          ul: ({ children }) => (
            <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>
          ),
          li: ({ children }) => <li>{children}</li>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default function ChatWidget() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", text: GREETING_TEXT },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, error, isLoading]);

  async function handleSendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text: trimmed,
    };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setError(false);
    setIsLoading(true);
    setInput("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: toUIMessages(nextMessages) }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data: { text: string } = await response.json();
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", text: data.text },
      ]);
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    handleSendMessage(input);
  }

  return (
    <div className="flex h-dvh min-h-0 w-full flex-col bg-white dark:bg-zinc-900">
      <header className="flex shrink-0 items-center bg-zinc-900 px-[max(1rem,env(safe-area-inset-left))] pb-4 pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] dark:bg-zinc-800">
        <span className="text-base font-semibold text-white sm:text-lg">ZenHome Assistant</span>
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-y-contain px-[max(1rem,env(safe-area-inset-left))] py-4 pr-[max(1rem,env(safe-area-inset-right))] sm:space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "user" ? (
              <p className={`${BUBBLE_CLASSES} bg-zinc-900 text-white dark:bg-zinc-700`}>
                {message.text}
              </p>
            ) : (
              <AssistantMessage text={message.text} />
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <p className="rounded-2xl bg-zinc-100 px-4 py-3 text-base text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              Thinking…
            </p>
          </div>
        )}

        {error && (
          <div className="flex justify-start">
            <p className="max-w-[90%] whitespace-pre-line break-words rounded-2xl bg-red-50 px-4 py-3 text-base leading-relaxed text-red-900 dark:bg-red-950 dark:text-red-100 sm:max-w-[85%]">
              {ERROR_MESSAGE}
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex max-h-[40dvh] shrink-0 flex-col gap-2 overflow-y-auto overscroll-y-contain border-t border-zinc-200 p-3 pb-0 dark:border-zinc-800 sm:max-h-none">
        <div className="flex flex-wrap gap-2">
          {STARTER_QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              type="button"
              disabled={isLoading}
              onClick={() => handleSendMessage(reply)}
              className="min-h-11 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 active:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:active:bg-zinc-700"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSend}
        className="flex shrink-0 gap-2 border-t border-zinc-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] dark:border-zinc-800"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          aria-label="Message"
          disabled={isLoading}
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-zinc-300 bg-transparent px-4 py-2 text-base text-zinc-900 outline-none focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-100"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="min-h-11 shrink-0 rounded-xl bg-zinc-900 px-4 py-2 text-base font-medium text-white hover:bg-zinc-700 active:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:active:bg-zinc-500"
        >
          Send
        </button>
      </form>
    </div>
  );
}
