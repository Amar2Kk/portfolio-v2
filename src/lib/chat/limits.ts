type Message = { role: "user" | "assistant"; content: string };

export function parseMessages(body: unknown): Message[] | null {
  if (
    !body ||
    typeof body !== "object" ||
    !("messages" in body) ||
    !Array.isArray(body.messages)
  )
    return null;
  const messages: Message[] = [];
  for (const item of body.messages) {
    if (
      !item ||
      (item.role !== "user" && item.role !== "assistant") ||
      typeof item.content !== "string" ||
      item.content.length > 1000 ||
      !item.content.trim()
    )
      return null;
    messages.push({ role: item.role, content: item.content });
  }
  return messages.at(-1)?.role === "user" ? messages.slice(-12) : null;
}

const historyByIp = new Map<string, number[]>();
let day = "",
  requests = 0;

export function checkLimit(headers: Headers): string | null {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (day !== today) {
    day = today;
    requests = 0;
  }
  if (requests >= 400)
    return "Chat has reached its daily limit. Please try again tomorrow.";
  const ip =
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    headers.get("x-real-ip")?.trim() ||
    "unknown";
  const cutoff = now - 3600000;
  for (const [address, times] of historyByIp) {
    if (times[times.length - 1] <= cutoff) historyByIp.delete(address);
  }
  const recent = (historyByIp.get(ip) ?? []).filter((time) => time > cutoff);
  if (recent.length >= 20)
    return "You've reached 20 messages in an hour. Please try again later.";
  historyByIp.set(ip, [...recent, now]);
  requests++;
  return null;
}
