"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CannedCard,
  cannedText,
  quickQuestions,
  suggestionsFor,
  topicFor,
  type CannedTopic,
  type ProjectSummary,
} from "@/components/chat/canned";
import { AskHeading } from "@/components/chat/ask-heading";
import { onAskChat } from "@/components/chat/chat-events";
import AISuggestions from "@/components/kokonutui/ai-suggestions";
import AITextLoading from "@/components/kokonutui/ai-text-loading";
import { toast } from "@yusufceng1z/ding-react";
import { listenForKonami, matchEasterEgg } from "@/components/chat/easter-eggs";
import { MiniMarkdown } from "@/components/chat/mini-markdown";
import { StreamText } from "@/components/chat/reveal";
import { cn } from "@/lib/utils";

type Message =
  | { id: number; role: "user"; text: string }
  | {
      id: number;
      role: "assistant";
      text: string;
      pending?: boolean;
      error?: boolean;
      /** Built-in reply: type it out instead of showing it whole. */
      typed?: boolean;
    }
  | { id: number; role: "assistant"; card: CannedTopic };

let nextId = 0;
const MAX_LEN = 1000;

export function Chat({ projects }: { projects: ProjectSummary[] }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);

  // Konami code toggles RGB mode, wherever focus is.
  useEffect(
    () =>
      listenForKonami((on) => {
        if (on)
          toast.success("RGB mode on", {
            description: "Every build needs it. Enter the code again to turn it off.",
          });
        else toast.info("RGB mode off");
      }),
    [],
  );

  // Other tiles can ask questions through a window event.
  const askRef = useRef<(q: string) => void>(() => {});
  useEffect(() => onAskChat((q) => askRef.current(q)), []);

  const push = (...m: Message[]) => setMessages((prev) => [...prev, ...m]);

  // Built-in answers wait a beat behind the typing indicator, like a reply.
  function askCanned(topic: CannedTopic) {
    if (busy) return;
    const q = quickQuestions.find((x) => x.topic === topic)!;
    const replyId = nextId++;
    push(
      { id: nextId++, role: "user", text: q.ask },
      { id: replyId, role: "assistant", text: "", pending: true },
    );
    setBusy(true);
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === replyId ? { id: replyId, role: "assistant", card: topic } : m,
        ),
      );
      setBusy(false);
    }, 550);
  }

  async function ask(raw: string) {
    const text = raw.trim().slice(0, MAX_LEN);
    if (!text || busy) return;

    const egg = matchEasterEgg(text);
    if (egg) {
      push(
        { id: nextId++, role: "user", text },
        { id: nextId++, role: "assistant", text: egg.text, typed: true },
      );
      egg.effect();
      return;
    }

    const history = [...messages, { id: nextId++, role: "user" as const, text }];
    const replyId = nextId++;
    setMessages([...history, { id: replyId, role: "assistant", text: "", pending: true }]);
    setBusy(true);

    const update = (patch: Partial<{ text: string; pending: boolean; error: boolean }>) =>
      setMessages((prev) =>
        prev.map((m) => (m.id === replyId && "text" in m ? { ...m, ...patch } : m)),
      );

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: history
            .map((m) => ({
              role: m.role,
              content: "card" in m ? cannedText(m.card, projects) : m.text,
            }))
            .filter((m) => m.content)
            .slice(-12),
        }),
      });
      if (!res.ok || !res.body) {
        const msg = (await res.text().catch(() => "")) || "Something went wrong. Try again in a moment.";
        update({ text: msg, pending: false, error: true });
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        update({ text: acc, pending: false });
      }
      if (!acc) update({ text: "I came up empty there. Try asking another way.", pending: false, error: true });
    } catch {
      update({ text: "The connection dropped. Try again?", pending: false, error: true });
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    askRef.current = (q) => void ask(q);
  });

  // Chips: every topic to start, then follow-ups that suit the last answer.
  const last = messages.at(-1);
  const lastTopic = last && "card" in last ? last.card : undefined;
  const asked = new Set(
    messages.flatMap((m) => ("card" in m ? [m.card] : [])),
  );
  const suggestions = suggestionsFor(lastTopic, asked, messages.length === 0);

  // Built-in topics answer from the content; anything else goes to the AI.
  function send(text: string) {
    const topic = topicFor(text);
    if (topic) askCanned(topic);
    else void ask(text);
  }

  return (
    <>
      <section
        aria-label="Chat"
        className="@container flex h-[30rem] flex-col lg:h-auto lg:flex-1 gap-3 rounded-[28px] bg-brand/12 p-4 ring-1 ring-brand/15 lg:min-h-0 dark:bg-brand/10"
      >
        <div className="flex items-center justify-between gap-3 px-1">
          <AskHeading cycling={messages.length === 0} />
          <p className="flex shrink-0 items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" />
            AI
            <span className="@max-[20rem]:hidden">· from my portfolio</span>
          </p>
        </div>
        <Thread messages={messages} projects={projects} />
        <AISuggestions
          suggestions={busy ? [] : suggestions}
          onSend={send}
          disabled={busy}
          greeting={null}
          placeholder="Ask me anything..."
          placeholders={[
            "Ask me anything...",
            "What's your stack?",
            "What did you build at Sehatech?",
            "Why did you switch from accounting?",
            "Are you open to relocation?",
          ]}
          className="min-h-0 max-w-none flex-none gap-3"
        />
      </section>

    </>
  );
}

function Thread({
  messages,
  projects,
}: {
  messages: Message[];
  projects: ProjectSummary[];
}) {
  const box = useRef<HTMLDivElement>(null);
  const last = messages.at(-1);
  const lastLen = last && "text" in last ? last.text.length : 0;

  // Keep the newest message in view, scrolling only the thread, never the page.
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, lastLen]);

  // Built-in answers grow as they type out; follow them while the reader is
  // at the bottom, but leave them be if they've scrolled up to read.
  const hasMessages = messages.length > 0;
  useEffect(() => {
    const el = box.current;
    const content = el?.firstElementChild;
    if (!el || !content) return;
    let atBottom = true;
    const onScroll = () => {
      atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
    };
    const follow = new ResizeObserver(() => {
      if (atBottom) el.scrollTop = el.scrollHeight;
    });
    el.addEventListener("scroll", onScroll, { passive: true });
    follow.observe(content);
    return () => {
      el.removeEventListener("scroll", onScroll);
      follow.disconnect();
    };
  }, [hasMessages]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-end px-1 pb-1">
        <p className="text-sm text-pretty text-muted-foreground">
          Ask about my work, my stack, or what I&apos;m playing. Or tap a topic
          below.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={box}
      data-lenis-prevent
      aria-live="polite"
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-0.5 py-1 text-sm leading-relaxed"
    >
      <div className="space-y-3">
      <AnimatePresence initial={false}>
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={cn("flex", m.role === "user" && "justify-end")}
          >
            {m.role === "assistant" && "pending" in m && m.pending ? (
              <AITextLoading
                texts={["Thinking...", "Checking my notes...", "Writing..."]}
                label="Ammar's AI is replying"
                className="justify-start px-1 py-2 text-sm font-medium text-muted-foreground"
              />
            ) : m.role === "user" ? (
              <p className="max-w-[85%] rounded-[20px] rounded-br-md bg-foreground px-3.5 py-2.5 text-background">
                {m.text}
              </p>
            ) : (
              <div
                className={cn(
                  "max-w-[92%] rounded-[20px] rounded-bl-md bg-background px-3.5 py-2.5 ring-1 ring-foreground/8",
                  "text" in m && m.error && "text-muted-foreground",
                )}
              >
                {"card" in m ? (
                  <CannedCard topic={m.card} projects={projects} />
                ) : m.typed ? (
                  <StreamText text={m.text} markdown />
                ) : (
                  <MiniMarkdown text={m.text} />
                )}
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      </div>
          </div>
  );
}
