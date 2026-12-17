"use client";

const EVENT = "portfolio:ask";

/** Ask the chat a question from anywhere on the page. */
export function askChat(question: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: question }));
}

export function onAskChat(handler: (question: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
