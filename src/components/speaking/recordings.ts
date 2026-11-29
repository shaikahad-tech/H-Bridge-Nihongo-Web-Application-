"use client";

/**
 * On-device recordings (IndexedDB). Recordings are never uploaded: they live
 * in this browser only, one per item part (the latest replaces the last), so
 * the learner can compare today's attempt with the model and delete them all
 * at any time. Every call fails soft — private browsing or a blocked store
 * just means nothing is kept between visits.
 */
const DB = "jplearn-speaking";
const STORE = "recordings";

function open(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") return resolve(null);
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  return open().then(
    (db) =>
      new Promise<T | null>((resolve) => {
        if (!db) return resolve(null);
        try {
          const tx = db.transaction(STORE, mode);
          const req = fn(tx.objectStore(STORE));
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
          tx.oncomplete = () => db.close();
        } catch {
          resolve(null);
        }
      }),
  );
}

export const saveRecording = (key: string, blob: Blob) => run("readwrite", (s) => s.put(blob, key)).then(() => undefined);
export const loadRecording = (key: string) => run<Blob | undefined>("readonly", (s) => s.get(key)).then((b) => b ?? null);
export const clearRecordings = () => run("readwrite", (s) => s.clear()).then(() => undefined);
export const countRecordings = () => run<number>("readonly", (s) => s.count()).then((n) => n ?? 0);
