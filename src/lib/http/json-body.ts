// Bound bytes as they arrive, including requests without Content-Length.
export async function jsonObject(req: Request, maxBytes: number): Promise<Record<string, unknown> | 400 | 413> {
  if (Number(req.headers.get("content-length")) > maxBytes) return 413;
  const reader = req.body?.getReader();
  if (!reader) return 400;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return 413;
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    const value = JSON.parse(text + decoder.decode());
    return value !== null && typeof value === "object" && !Array.isArray(value) ? value : 400;
  } catch {
    return 400;
  } finally {
    reader.releaseLock();
  }
}
