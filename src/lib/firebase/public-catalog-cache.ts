const entries = new Map<string, { expiresAt: number; value: Promise<unknown> }>();

export function publicCatalog<T>(key: string, load: () => Promise<T>): Promise<T> {
  const existing = entries.get(key);
  if (existing && existing.expiresAt > Date.now()) return existing.value as Promise<T>;

  const value = load().catch((error) => {
    if (entries.get(key)?.value === value) entries.delete(key);
    throw error;
  });
  if (entries.size >= 128) entries.delete(entries.keys().next().value!);
  entries.set(key, { expiresAt: Date.now() + 3_600_000, value });
  return value;
}
