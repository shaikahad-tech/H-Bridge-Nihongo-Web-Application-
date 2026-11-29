import { publicCatalog } from "./public-catalog-cache";
import { z } from "zod";
import type { JlptLevel } from "@/lib/grammar/contract";
import type { PointState } from "@/lib/grammar/progress";
import type { GrammarDashboard, PointLookup, ReferenceFilters, ReferenceItem } from "@/lib/grammar/queries";
import { GRAMMAR_CATEGORIES, isCategoryKey, isControlledTag, isRegister } from "@/lib/grammar/taxonomy";

export interface GrammarReferenceEntry {
  item: ReferenceItem;
  categoryKeys: string[];
  formKeys: string[];
  registerKey: string | null;
}

const levelSchema = z.enum(["N5", "N4", "N3", "N2", "N1"]);

async function read(path: string): Promise<unknown | null> {
  return publicCatalog("grammar:" + path, async () => {
    const project = process.env.FIREBASE_PROJECT_ID;
    if (!project) throw new Error("Firebase project is not configured");
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/catalog/grammar/${path}`, { next: { revalidate: 3600 } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore grammar catalogue read failed: ${response.status}`);
    const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
    return JSON.parse(envelope.fields.payload.stringValue) as unknown;
  });
}

export function validateGrammarPoint(raw: unknown): PointLookup {
  const lookup = z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("found"), page: z.object({ slug: z.string(), title: z.string(), practice: z.array(z.object({ options: z.array(z.object({ id: z.string(), text: z.string() }).strict()) }).passthrough()) }).passthrough() }),
    z.object({ kind: z.literal("redirect"), slug: z.string() }),
    z.object({ kind: z.literal("missing") }),
  ]).parse(raw);
  if (lookup.kind !== "found") throw new Error("Only found grammar points may be published");
  if (lookup.page.practice.some((exercise) => JSON.stringify(exercise).match(/"(?:isCorrect|correctId|feedback|answerId)"\s*:/))) {
    throw new Error(`Public grammar answer leaked: ${lookup.page.slug}`);
  }
  return lookup as unknown as PointLookup;
}

export function validateGrammarDashboard(raw: unknown): GrammarDashboard {
  return z.object({ level: levelSchema, defaultLevel: levelSchema, tracks: z.array(z.object({ slug: z.string(), title: z.string() }).passthrough()), levels: z.array(z.object({ level: levelSchema }).passthrough()) }).passthrough().parse(raw) as unknown as GrammarDashboard;
}

export async function firestoreGrammarPoint(slug: string): Promise<PointLookup> {
  if (!/^[\p{L}\p{N}〜()-]{1,200}$/u.test(slug)) return { kind: "missing" };
  const raw = await read(`items/${encodeURIComponent(slug)}`);
  return raw ? validateGrammarPoint(raw) : { kind: "missing" };
}

export async function firestoreGrammarDashboard(level: JlptLevel): Promise<GrammarDashboard> {
  const raw = await read(`dashboards/${level}`);
  if (!raw) throw new Error(`Grammar dashboard ${level} is missing`);
  const dashboard = validateGrammarDashboard(raw);
  if (dashboard.level !== level) throw new Error(`Grammar dashboard level mismatch: ${level}`);
  return dashboard;
}

export function validateGrammarReference(raw: unknown): GrammarReferenceEntry[] {
  return z.array(z.object({
    item: z.object({ slug: z.string(), title: z.string(), structure: z.string(), summary: z.string(), jlpt: levelSchema.nullable(), banner: z.string(), category: z.string().nullable(), register: z.string().nullable(), state: z.string() }),
    categoryKeys: z.array(z.string()), formKeys: z.array(z.string()), registerKey: z.string().nullable(),
  })).parse(raw) as GrammarReferenceEntry[];
}

export async function firestoreGrammarReference(f: ReferenceFilters, stateOf?: (item: ReferenceItem) => PointState) {
  const raw = await read("reference/all");
  if (!raw) throw new Error("Grammar reference index is missing");
  const q = f.q?.trim().toLocaleLowerCase();
  const entries = validateGrammarReference(raw).filter(({ item, categoryKeys, formKeys, registerKey }) =>
    (!f.level || item.jlpt === f.level) &&
    (!f.category || !isCategoryKey(f.category) || categoryKeys.includes(f.category)) &&
    (!f.form || !isControlledTag(f.form) || formKeys.includes(f.form)) &&
    (!f.register || !isRegister(f.register) || registerKey === f.register) &&
    (!q || [item.title, item.structure, item.summary, item.slug].some((value) => value.toLocaleLowerCase().includes(q))) &&
    (!f.state || (stateOf?.(item) ?? item.state) === f.state),
  );
  const total = entries.length;
  const page = Math.max(1, f.page ?? 1);
  return { total, page, pages: Math.max(1, Math.ceil(total / 40)), items: entries.slice((page - 1) * 40, page * 40).map(({ item }) => ({ ...item, state: stateOf?.(item) ?? item.state })), categories: GRAMMAR_CATEGORIES.map(({ key, label }) => ({ key, label })) };
}
