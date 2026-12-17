"use client";

import { MessageCircleQuestionIcon } from "lucide-react";
import { Tile } from "@/components/bento/tile";
import { askChat } from "@/components/chat/chat-events";

const prompts = [
  "Why did you switch from accounting to code?",
  "What was the hardest part of the Salla migration?",
  "Which PC would you build right now?",
  "What's your Marvel Rivals main?",
  "How did you make the storefront faster?",
];

/** 1×1 tile that asks the chat a random question. */
export function AskTile() {
  return (
    <Tile tint="pink" label="Ask me something" className="p-0">
      <button
        type="button"
        onClick={() => askChat(prompts[Math.floor(Math.random() * prompts.length)])}
        className="flex flex-1 flex-col p-5 text-left"
      >
        <MessageCircleQuestionIcon className="size-9 text-(--tile-ink) transition-transform duration-300 group-hover:-rotate-12" />
        <span className="mt-auto font-semibold tracking-tight">Ask me something</span>
        <span className="text-sm text-muted-foreground">Surprise question</span>
      </button>
    </Tile>
  );
}
