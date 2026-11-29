import type { JlptLevel } from "../types";
import type { ReadingFormat } from "./standards";

export const READING_OBJECTIVES: Record<JlptLevel, string> = {
  N5: "Understand simple messages, daily events, times, places and basic instructions.",
  N4: "Follow everyday explanations, reasons and sequences; combine conditions in notices.",
  N3: "Follow connected paragraphs, resolve references and distinguish a writer’s conclusion from examples.",
  N2: "Compare viewpoints, follow arguments and retrieve information across detailed notices and tables.",
  N1: "Interpret qualified claims, implicit attitudes and complex arguments across abstract or literary texts.",
};

export const READING_STRATEGIES: Record<ReadingFormat, { goal: string; steps: string[]; trap: string }> = {
  short: {
    goal: "Find the exact message before choosing an answer.",
    steps: ["Identify who is speaking, to whom, and why.", "Mark the request, reason or conclusion; check negatives and time expressions.", "Choose a paraphrase supported by the text, not an option that only repeats its words."],
    trap: "An option may mention a true detail but fail to answer the question.",
  },
  mid: {
    goal: "Connect events and ideas across paragraphs.",
    steps: ["Give each paragraph a short purpose: situation, reason, example or conclusion.", "Trace これ・それ and omitted subjects back to the relevant idea.", "Check what changed after しかし・ところが and what follows だから・つまり."],
    trap: "Do not confuse an earlier belief or another person’s words with the writer’s final view.",
  },
  long: {
    goal: "Keep track of the whole text while answering local questions.",
    steps: ["Map the opening situation, turning point and ending.", "For each question, find the relevant paragraph and read its surrounding sentences.", "Check a summary against the whole passage, including qualifications."],
    trap: "A memorable example is not necessarily the main point.",
  },
  integrated: {
    goal: "Compare two texts on the same issue.",
    steps: ["Summarize A and B separately in one sentence each.", "Separate shared facts from each writer’s proposal or evaluation.", "For a comparison answer, locate evidence in both texts."],
    trap: "Agreement on a problem does not imply agreement on its solution.",
  },
  thematic: {
    goal: "Explain the claim and the reasoning that supports it.",
    steps: ["Distinguish the writer’s claim from quoted views and hypothetical examples.", "Track concessions such as 確かに and contrasts such as とはいえ.", "Choose a conclusion with the same scope and strength as the writer’s."],
    trap: "Avoid answers that turn a qualified claim into an absolute rule.",
  },
  info: {
    goal: "Find an option that satisfies every stated condition.",
    steps: ["List the person’s constraints: date, time, eligibility, price and purpose.", "Scan headings and table columns before reading every detail.", "Check exceptions, deadlines, exclusions and footnotes before selecting."],
    trap: "A convenient option can still fail one essential condition.",
  },
};
