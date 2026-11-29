/**
 * 音読 (read aloud), N5–N1: eight Reading passages per level, read aloud at a
 * steady pace. The text stays in the Reading packs (already validated there);
 * each item names its passage and borrows its Japanese title.
 */
import { READING_PASSAGES } from "../../../reading/content";
import type { JlptLevel } from "@/lib/types";
import type { SpeakingItem } from "../../contract";
import { g, ra } from "../helpers";

const PICKS: Record<JlptLevel, string[]> = {
  N5: ["n5-mid-01-public-bath", "n5-mid-02-family-mountain", "n5-mid-03-cooking-class", "n5-mid-04-thank-you-letter", "n5-short-01-note-from-mum", "n5-short-04-cold-day", "n5-short-06-party-saturday", "n5-short-07-my-room"],
  N4: ["n4-mid-01-learning-to-ride", "n4-mid-02-first-part-time-job", "n4-mid-03-letters-to-grandmother", "n4-mid-04-morning-market", "n4-short-01-borrowed-umbrella", "n4-short-04-morning-run", "n4-short-07-new-bakery", "n4-short-10-fathers-cooking"],
  N3: ["n3-mid-01-without-a-map", "n3-mid-02-grandmother-keeps-things", "n3-mid-05-choir", "n3-mid-06-the-dog", "n3-mid-08-small-bookshop", "n3-long-02-restaurant-notebook", "n3-long-03-small-town", "n3-short-14-new-year-cards"],
  N2: ["n2-mid-01-small-talk", "n2-mid-03-fathers-tools", "n2-mid-04-reading-slowly", "n2-mid-05-chance-conversations", "n2-mid-06-piano-at-forty", "n2-mid-08-reading-the-air", "n2-short-06-handwritten-notes", "n2-short-10-waiting-time"],
  N1: ["n1-mid-01-nostalgia", "n1-mid-03-dialect", "n1-mid-04-mending", "n1-mid-06-reading-aloud", "n1-mid-07-shopping-street", "n1-mid-09-satoyama", "n1-short-01-shared-quiet", "n1-short-12-silence-in-conversation"],
};

/** Above-level words in the borrowed titles. */
const TITLE_GLOSS: Record<string, ReturnType<typeof g>[]> = {
  "n5-mid-01-public-bath": [g("せんとう", "せんとう", "public bath")],
  "n3-mid-02-grandmother-keeps-things": [g("工夫", "くふう", "a clever way of doing something")],
  "n2-mid-01-small-talk": [g("雑談", "ざつだん", "small talk, chatting")],
};

const PURPOSE: Record<JlptLevel, string> = {
  N5: "Read a short text aloud clearly, one phrase at a time.",
  N4: "Read a short text aloud smoothly, without stopping inside words.",
  N3: "Read an essay aloud at a natural pace, pausing at commas and full stops.",
  N2: "Read an essay aloud with natural rhythm and clear long sounds.",
  N1: "Read a reflective essay aloud fluently, with pauses that follow the meaning.",
};

export const READ_ALOUD: SpeakingItem[] = (Object.keys(PICKS) as JlptLevel[]).flatMap((level) =>
  PICKS[level].map((slug, i) => {
    const p = READING_PASSAGES.find((x) => x.slug === slug);
    if (!p) throw new Error(`read-aloud: no Reading passage ${slug}`);
    const topic = slug.split("-").slice(3).join("-");
    return ra({
      slug: `${level.toLowerCase()}-ra-${String(i + 1).padStart(3, "0")}-${topic}`,
      level,
      title: `Read aloud: ${p.title}`,
      titleJa: p.titleJa,
      purpose: PURPOSE[level],
      glossary: TITLE_GLOSS[slug] ?? [],
      passage: slug,
    });
  }),
);
