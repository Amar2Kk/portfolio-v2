"use client";

import { gsap } from "@/lib/gsap";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Rains emoji down the screen. Does nothing under reduced motion. */
export function emojiRain(emojis: string[], count = 28) {
  if (reducedMotion()) return;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:100;overflow:hidden";
  document.body.appendChild(layer);

  const tl = gsap.timeline({ onComplete: () => layer.remove() });
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.textContent = emojis[i % emojis.length];
    el.style.cssText = `position:absolute;top:-60px;left:${Math.random() * 100}vw;font-size:${
      24 + Math.random() * 28
    }px`;
    layer.appendChild(el);
    tl.to(
      el,
      {
        y: window.innerHeight + 120,
        x: gsap.utils.random(-80, 80),
        rotation: gsap.utils.random(-200, 200),
        duration: gsap.utils.random(1.6, 2.8),
        ease: "power1.in",
      },
      Math.random() * 0.8,
    );
  }
}

export type EggReply = { text: string; effect: () => void };

/** Returns a reply when the message is an easter egg, otherwise null. */
export function matchEasterEgg(message: string): EggReply | null {
  const m = message.trim().toLowerCase().replace(/[!.?]+$/, "");
  if (m === "gg" || m === "gg wp" || m === "ggwp") {
    return {
      text: "gg wp 🎮 You found an easter egg. There are two more: try saying **pizza time**, or press ↑ ↑ ↓ ↓ ← → ← → B A anywhere.",
      effect: () => emojiRain(["🎮", "🏆", "⭐"]),
    };
  }
  if (m === "pizza time") {
    return {
      text: "🍕 IT'S PIZZA TIME. That's my Steam name, by the way.",
      effect: () => emojiRain(["🍕"], 36),
    };
  }
  return null;
}

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

/** Listens for the Konami code and toggles RGB mode on <html>. Returns a cleanup. */
export function listenForKonami(onToggle: (on: boolean) => void) {
  let pos = 0;
  const handler = (e: KeyboardEvent) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
    if (pos === KONAMI.length) {
      pos = 0;
      const on = document.documentElement.classList.toggle("rgb-mode");
      onToggle(on);
    }
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}
