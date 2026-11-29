/** Keep a page usable while its remote data source is unavailable. */
export async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<{ data: T; ok: boolean }> {
  try {
    return { data: await fn(), ok: true };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[safeQuery] data unavailable:", (error as Error).message);
    }
    return { data: fallback, ok: false };
  }
}
