import { createHash } from "node:crypto";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { z } from "zod";
import type { JlptLevel } from "@/lib/types";
import { mockSeconds, READING_FORMATS, timeLimit, type ReadingFormat, type TimerMode } from "@/lib/reading/standards";
import type { MockResult, MockRun, ReaderPassage } from "@/lib/reading/types";
import { getFirebaseAdminApp } from "./admin";
import { firestoreReaderPassage, firestoreReadingDashboard } from "./reading-catalog";
import { makeReadingResult, readReadingKey, refreshReadingSpeed } from "./reading-attempts";

const Answer = z.object({ questionId: z.string(), answerId: z.string().nullable() });
export const MockProgress = z.object({
  mockId: z.string().uuid(), answers: z.array(Answer).max(40),
  elapsedSec: z.number().int().min(0).max(6 * 3600),
  timer: z.enum(["paced", "extended", "untimed"]),
  passageSeconds: z.record(z.string(), z.number().int().min(0).max(6 * 3600)).optional(),
});
type Progress = z.infer<typeof MockProgress>;
type Passage = { slug: string; attemptId: string; format: ReadingFormat; title: string; titleJa: string; chars: number; contentHash: string };
type StoredMock = {
  level: JlptLevel; set: number; preview: boolean; timerMode: TimerMode;
  timeLimitSec: number; startedAt: Date | Timestamp; elapsedSec: number;
  status: "IN_PROGRESS" | "FINISHED"; passages: Passage[];
  answers: Record<string, string | null>; result?: MockResult;
};

const db = () => getFirestore(getFirebaseAdminApp());
const root = (uid: string) => db().collection("users").doc(uid);
const mocks = (uid: string) => root(uid).collection("readingMocks");
const attemptId = (key: string) => createHash("sha256").update(key).digest("hex");
const asDate = (value: Date | Timestamp) => value instanceof Timestamp ? value.toDate() : value;

async function mockPassages(level: JlptLevel, set: number) {
  const dashboard = await firestoreReadingDashboard(level);
  const summary = dashboard.mocks.find((item) => item.set === set);
  if (!summary || (summary.availability !== "scored" && summary.availability !== "preview")) return null;
  const cards = dashboard.library.filter((card) => card.mockSet === set)
    .sort((a, b) => READING_FORMATS.indexOf(a.format) - READING_FORMATS.indexOf(b.format));
  if (cards.length !== summary.passages) throw new Error(`Reading mock catalogue mismatch: ${level}/${set}`);
  const keys = await Promise.all(cards.map((card) => readReadingKey(card.slug)));
  if (keys.some((key) => !key?.practisable)) return null;
  return { summary, cards, keys };
}

export async function startFirestoreMock(uid: string, level: JlptLevel, set: number, timer: TimerMode) {
  const found = await mockPassages(level, set);
  if (!found) return null;
  const slot = root(uid).collection("readingMockSlots").doc(`${level}-${set}`);
  return db().runTransaction(async (tx) => {
    const current = await tx.get(slot);
    const openId = current.get("openId") as string | null | undefined;
    if (openId) {
      const open = await tx.get(mocks(uid).doc(openId));
      if (open.exists && open.get("status") === "IN_PROGRESS") return { mockId: openId, resumed: true };
    }
    const mockId = crypto.randomUUID();
    const passages: Passage[] = found.cards.map((card, index) => ({
      slug: card.slug, attemptId: attemptId(`mock:${mockId}:${card.slug}`),
      format: card.format, title: card.title, titleJa: card.titleJa,
      chars: card.charCount, contentHash: found.keys[index]!.contentHash,
    }));
    tx.create(mocks(uid).doc(mockId), { level, set, preview: found.summary.availability === "preview",
      timerMode: timer, timeLimitSec: mockSeconds(level), startedAt: new Date(), elapsedSec: 0,
      status: "IN_PROGRESS", answers: {}, passages });
    tx.set(slot, { openId: mockId });
    return { mockId, resumed: false };
  });
}

async function ownMock(uid: string, id: string): Promise<StoredMock | null> {
  if (!z.string().uuid().safeParse(id).success) return null;
  const snap = await mocks(uid).doc(id).get();
  return snap.exists ? snap.data() as StoredMock : null;
}

export async function getFirestoreMockStatus(uid: string, id: string) {
  return (await ownMock(uid, id))?.status ?? null;
}

export async function getFirestoreMockRun(uid: string, id: string): Promise<MockRun | null> {
  const mock = await ownMock(uid, id);
  if (!mock || mock.status !== "IN_PROGRESS") return null;
  const passages: { attemptId: string; passage: ReaderPassage }[] = [];
  for (const item of mock.passages) {
    const passage = await firestoreReaderPassage(item.slug);
    if (!passage) throw new Error(`Missing reading mock passage: ${item.slug}`);
    passages.push({ attemptId: item.attemptId, passage });
  }
  return { id, level: mock.level, set: mock.set, preview: mock.preview, timerMode: mock.timerMode,
    timeLimitSec: mock.timeLimitSec, elapsedSec: mock.elapsedSec, passages,
    answers: Object.fromEntries(Object.entries(mock.answers).filter((entry): entry is [string, string] => typeof entry[1] === "string")) };
}

async function validatedAnswers(mock: StoredMock, answers: Progress["answers"]) {
  const keys = await Promise.all(mock.passages.map((passage) => readReadingKey(passage.slug)));
  if (keys.some((key, index) => !key || key.contentHash !== mock.passages[index]!.contentHash)) return null;
  const questions = new Map(keys.flatMap((key) => key!.questions.map((question) => [question.id, question] as const)));
  const out: Record<string, string | null> = {};
  for (const answer of answers) {
    const question = questions.get(answer.questionId);
    if (!question || answer.questionId in out || (answer.answerId !== null &&
      !question.options.some((option) => option.id === answer.answerId))) return null;
    out[answer.questionId] = answer.answerId;
  }
  return { answers: out, keys: keys.map((key) => key!) };
}

function elapsedSeconds(raw: number, mock: StoredMock, now: Date) {
  const wall = Math.ceil((now.getTime() - asDate(mock.startedAt).getTime()) / 1000) + 5;
  return Math.max(mock.elapsedSec, Math.max(1, Math.min(raw, wall, 6 * 3600)));
}

export async function saveFirestoreMock(uid: string, input: Progress) {
  const mock = await ownMock(uid, input.mockId);
  if (!mock) return { ok: false as const, error: "not-found" as const };
  if (mock.status === "FINISHED") return { ok: true as const, finished: true };
  const checked = await validatedAnswers(mock, input.answers);
  if (!checked) return { ok: false as const, error: "invalid-response" as const };
  const ref = mocks(uid).doc(input.mockId);
  return db().runTransaction(async (tx) => {
    const current = await tx.get(ref);
    if (current.get("status") === "FINISHED") return { ok: true as const, finished: true };
    const latest = current.data() as StoredMock;
    tx.update(ref, { answers: { ...latest.answers, ...checked.answers },
      elapsedSec: elapsedSeconds(input.elapsedSec, latest, new Date()), timerMode: input.timer });
    return { ok: true as const, finished: false };
  });
}

export async function finishFirestoreMock(uid: string, input: Progress) {
  const mock = await ownMock(uid, input.mockId);
  if (!mock) return { ok: false as const, error: "not-found" as const };
  if (mock.status === "FINISHED") return { ok: true as const, mockId: input.mockId };
  const checked = await validatedAnswers(mock, input.answers);
  if (!checked) return { ok: false as const, error: "invalid-response" as const };
  const now = new Date();
  const ref = mocks(uid).doc(input.mockId);
  const slot = root(uid).collection("readingMockSlots").doc(`${mock.level}-${mock.set}`);
  const finished = await db().runTransaction(async (tx) => {
    const [snap, open] = await Promise.all([tx.get(ref), tx.get(slot)]);
    if (snap.get("status") === "FINISHED") return false;
    const current = snap.data() as StoredMock;
    const answers = { ...current.answers, ...checked.answers };
    const elapsedSec = elapsedSeconds(input.elapsedSec, current, now);
    const measured = current.passages.reduce((total, passage) => total + (input.passageSeconds?.[passage.attemptId] ?? 0), 0);
    const chars = current.passages.reduce((total, passage) => total + passage.chars, 0) || 1;
    const results = current.passages.map((passage, index) => {
      const raw = measured > 0 ? (input.passageSeconds?.[passage.attemptId] ?? 0) * Math.min(1, elapsedSec / measured)
        : elapsedSec * passage.chars / chars;
      const seconds = Math.max(1, Math.round(raw));
      const key = checked.keys[index]!;
      const attempt = makeReadingResult(key, { attemptId: passage.attemptId, mode: "exam", seconds,
        timerMode: input.timer, finishedAt: now,
        answers: key.questions.map((question) => ({ questionId: question.id, answerId: answers[question.id] ?? null })) });
      if (!attempt) throw new Error(`Cannot grade mock passage: ${passage.slug}`);
      return { passage, attempt };
    });
    const correct = results.reduce((total, item) => total + item.attempt.correct, 0);
    const total = results.reduce((sum, item) => sum + item.attempt.total, 0);
    const limit = timeLimit(current.timeLimitSec, input.timer);
    const byFormat = READING_FORMATS.flatMap((format) => {
      const rows = results.filter((item) => item.passage.format === format);
      return rows.length ? [{ format, correct: rows.reduce((sum, item) => sum + item.attempt.correct, 0),
        total: rows.reduce((sum, item) => sum + item.attempt.total, 0) }] : [];
    });
    const result: MockResult = { id: input.mockId, level: current.level, set: current.set,
      preview: current.preview, timerMode: input.timer, timeLimitSec: current.timeLimitSec,
      elapsedSec, overTime: limit !== null && elapsedSec > limit,
      correct, total, finishedAt: now.toISOString(), byFormat,
      passages: results.map(({ passage, attempt }) => ({ attemptId: attempt.attemptId,
        slug: passage.slug, title: passage.title, titleJa: passage.titleJa,
        format: passage.format, correct: attempt.correct, total: attempt.total, seconds: attempt.seconds })) };
    for (const { passage, attempt } of results) {
      tx.create(root(uid).collection("readingAttempts").doc(attempt.attemptId), {
        clientKey: `mock:${input.mockId}:${passage.slug}`, slug: passage.slug,
        level: current.level, format: passage.format, contentHash: passage.contentHash,
        result: attempt, finishedAt: now });
    }
    tx.update(ref, { status: "FINISHED", answers, elapsedSec, timerMode: input.timer,
      finishedAt: now, correct, total, result });
    if (open.get("openId") === input.mockId) tx.update(slot, { openId: null });
    return true;
  });
  if (finished) await refreshReadingSpeed(uid);
  return { ok: true as const, mockId: input.mockId };
}

export async function getFirestoreMockResult(uid: string, id: string): Promise<MockResult | null> {
  const mock = await ownMock(uid, id);
  return mock?.status === "FINISHED" ? mock.result ?? null : null;
}

export async function listFirestoreMocks(uid: string, level: JlptLevel): Promise<{ id: string; level: JlptLevel; set: number; status: StoredMock["status"]; preview: boolean; startedAt: Date; result: MockResult | null }[]> {
  const snapshot = await mocks(uid).where("level", "==", level).get();
  return snapshot.docs.map((doc) => {
    const data = doc.data() as StoredMock;
    return { id: doc.id, level: data.level, set: data.set, status: data.status,
      preview: data.preview, startedAt: asDate(data.startedAt), result: data.result ?? null };
  });
}
