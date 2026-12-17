import { getChatContext } from "@/lib/chat/context";
import { checkLimit, parseMessages } from "@/lib/chat/limits";

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
};

function reply(status: number, message: string) {
  return new Response(message, { status, headers });
}

function textDeltas(body: ReadableStream<Uint8Array>) {
  let pending = "";
  const encoder = new TextEncoder();
  // SSE frames can span chunks, including in the middle of a UTF-8 character.
  function emit(
    frame: string,
    controller: TransformStreamDefaultController<Uint8Array>,
  ) {
    const data = frame
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n");
    if (!data || data === "[DONE]") return;
    const event = JSON.parse(data);
    if (
      event.type === "response.output_text.delta" &&
      typeof event.delta === "string"
    ) {
      controller.enqueue(encoder.encode(event.delta));
    } else if (
      event.type === "error" ||
      event.type === "response.failed" ||
      event.type === "response.incomplete"
    ) {
      console.warn("Chat stream incomplete");
      controller.terminate();
    }
  }
  const decoder = new TextDecoder();
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        pending += decoder.decode(chunk, { stream: true });
        const frames = pending.split(/\r?\n\r?\n/);
        pending = frames.pop() ?? "";
        for (const frame of frames) emit(frame, controller);
      },
      flush(controller) {
        pending += decoder.decode();
        if (pending) emit(pending, controller);
      },
    }),
  );
}

export async function POST(request: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    console.warn("Chat API key unavailable");
    return reply(503, "Chat is currently unavailable.");
  }
  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages)
    return reply(
      400,
      "Send a valid conversation ending with a user message, up to 1000 characters per message.",
    );
  const limit = checkLimit(request.headers);
  if (limit) return reply(429, limit);

  try {
    const instructions = await getChatContext();
    if (!instructions) return reply(503, "Chat is currently unavailable.");
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(60000)]),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-5.4-mini",
        instructions,
        input: messages,
        stream: true,
        store: false,
        reasoning: { effort: "low" },
        text: { verbosity: "low" },
        max_output_tokens: 1500,
      }),
    });
    if (!response.ok || !response.body) {
      const error = (await response.json().catch(() => null))?.error;
      if (error?.code === "model_not_found" || error?.param === "model") {
        console.warn("OpenAI rejected the configured model");
        return reply(502, "The configured chat model is unavailable.");
      }
      console.warn("OpenAI request failed", response.status);
      return reply(502, "Chat is temporarily unavailable. Please try again.");
    }
    return new Response(textDeltas(response.body), { headers });
  } catch {
    console.warn("Chat request failed");
    return reply(502, "Chat is temporarily unavailable. Please try again.");
  }
}
