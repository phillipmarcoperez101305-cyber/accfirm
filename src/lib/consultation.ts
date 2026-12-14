import { services } from "../data/firm.ts";

const maxBytes = 8192;

export async function readInquiry(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !== "application/json" ||
    Number(request.headers.get("content-length")) > maxBytes ||
    !request.body
  )
    return null;

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  const body = JSON.parse(text + decoder.decode());
  if (!body || body.website || body.consent !== "on") return null;
  const { name, email, message, service } = body;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email) ||
    typeof message !== "string" ||
    message.length > 1200
  )
    return null;

  const title =
    service === "general" ? "General consultation" : services.find((s) => s.slug === service)?.title;
  if (!title) return null;
  return { name: name.trim(), email, service: title, message: message.trim() };
}

// Short-lived, process-local throttle. Do not persist connection information in the inquiry database.
export function createThrottle() {
  const clients = new Map<string, { start: number; count: number }>();
  const interval = 60_000;
  let lastCleanup = 0;
  return (address: string, now = Date.now()) => {
    if (now - lastCleanup >= interval) {
      for (const [client, limit] of clients) {
        if (now - limit.start >= interval) clients.delete(client);
      }
      lastCleanup = now;
    }
    const limit = clients.get(address);
    if (!limit || now - limit.start >= interval) {
      clients.set(address, { start: now, count: 1 });
      return true;
    }
    return ++limit.count <= 10;
  };
}
