/**
 * Pilot episode contract.
 *
 * This is deliberately authored, bounded content rather than a prompt. It is
 * the browser-safe representation of the Episode → Scene → Beat → Objective
 * graph described in the product PRD. A future content service can persist the
 * same shape without changing the learner player.
 */
export type EpisodeLanguage = "en" | "ja";

export interface EpisodeChoice {
  id: string;
  label: string;
  response: string;
  nextBeat: number | null;
  correct?: boolean;
}

export interface EpisodeBeat {
  id: string;
  speaker: string;
  character: string;
  japanese?: string;
  reading?: string;
  english: string;
  audioText: string;
  learnerPrompt?: string;
  promptLanguage: EpisodeLanguage;
  choices?: EpisodeChoice[];
  objective?: string;
}

export interface Episode {
  slug: string;
  language: EpisodeLanguage;
  level: "Foundation" | "N5";
  title: string;
  titleJa: string;
  eyebrow: string;
  premise: string;
  setting: string;
  duration: number;
  character: { name: string; role: string; initial: string; voice: string };
  objectives: string[];
  fallback: string;
  beats: EpisodeBeat[];
}

export const PILOT_EPISODES: Episode[] = [
  {
    slug: "english-clear-check-in",
    language: "en",
    level: "Foundation",
    title: "A clear check-in",
    titleJa: "はじめの会話",
    eyebrow: "English · Meaning in context",
    premise:
      "You have joined a community class. Maya gives a quick instruction, and you practise asking for clarity with a natural, polite phrase.",
    setting: "Community language class · before the session begins",
    duration: 4,
    character: { name: "Maya", role: "Your class guide", initial: "M", voice: "en-US" },
    objectives: [
      "Understand a short instruction in context.",
      "Choose a natural way to ask for repetition.",
      "Hear the difference between direct and polite requests.",
    ],
    fallback:
      "This scene is fully authored. If live voice is unavailable, use the response choices and text playback to finish the learning goal.",
    beats: [
      {
        id: "welcome",
        speaker: "Maya",
        character: "Maya",
        english: "Hi, I’m Maya. Please put your name on the card and place it on the table in front of you.",
        audioText: "Hi, I’m Maya. Please put your name on the card and place it on the table in front of you.",
        promptLanguage: "en",
        objective: "Listen for the two actions: write your name, then put the card on the table.",
      },
      {
        id: "clarify",
        speaker: "Your turn",
        character: "You",
        english: "You heard the first instruction but missed where to put the card. Ask Maya to say that part again.",
        audioText: "You heard the first instruction but missed where to put the card. Ask Maya to say that part again.",
        learnerPrompt: "Choose the response that is clear and polite in a class.",
        promptLanguage: "en",
        choices: [
          { id: "polite", label: "Could you say that part again, please?", response: "Of course. Place the card on the table in front of you.", nextBeat: 2, correct: true },
          { id: "direct", label: "Say it again.", response: "I can repeat it. In a class, adding “could you” and “please” makes the request warmer.", nextBeat: 2 },
          { id: "off-task", label: "What is your name?", response: "I’m Maya. The useful next step is to ask about the instruction you missed.", nextBeat: 2 },
        ],
      },
      {
        id: "recap",
        speaker: "Maya",
        character: "Maya",
        english: "Nice job. “Could you say that part again, please?” tells me exactly what you need without sounding abrupt.",
        audioText: "Nice job. Could you say that part again, please? tells me exactly what you need without sounding abrupt.",
        promptLanguage: "en",
        objective: "Keep this phrase for any moment when you miss part of an instruction.",
      },
    ],
  },
  {
    slug: "tokyo-coffee-counter",
    language: "ja",
    level: "N5",
    title: "Your first coffee counter",
    titleJa: "はじめてのコーヒー",
    eyebrow: "Japanese · English → Japanese production",
    premise:
      "It is your first morning in Tokyo. Aoi is at the coffee counter with you. Order one coffee, then respond when the barista asks what size you want.",
    setting: "Tokyo café · morning",
    duration: 6,
    character: { name: "Aoi", role: "Your local guide", initial: "あ", voice: "ja-JP" },
    objectives: [
      "Understand a short café greeting in Japanese.",
      "Produce one order from an English intention.",
      "Recognise the size question and answer naturally.",
    ],
    fallback:
      "Aoi’s replies are reviewed, scene-bound scripts. If microphone or live character audio is unavailable, select a response and use Japanese text playback.",
    beats: [
      {
        id: "arrive",
        speaker: "Aoi",
        character: "Aoi",
        japanese: "おはよう。コーヒーをたのみますか。",
        reading: "おはよう。コーヒーをたのみますか。",
        english: "Good morning. Shall we order coffee?",
        audioText: "おはよう。コーヒーをたのみますか。",
        promptLanguage: "ja",
        objective: "Listen first. Tap English help only after you have tried the meaning.",
      },
      {
        id: "order",
        speaker: "Your turn",
        character: "You",
        english: "You want to say: “One coffee, please.”",
        audioText: "One coffee, please.",
        learnerPrompt: "Choose the Japanese line you would say to the barista.",
        promptLanguage: "en",
        choices: [
          { id: "coffee", label: "コーヒーを一つ、お願いします。", response: "いいですね。コーヒーを一つ、お願いします。", nextBeat: 2, correct: true },
          { id: "tea", label: "お茶を一つ、お願いします。", response: "That is polite, but お茶 means tea. You want コーヒー here.", nextBeat: 2 },
          { id: "thanks", label: "ありがとうございます。", response: "That means “thank you.” Use it after the order; first, name what you want.", nextBeat: 2 },
        ],
      },
      {
        id: "size",
        speaker: "Barista",
        character: "Barista",
        japanese: "サイズはいかがしますか。",
        reading: "サイズはいかがしますか。",
        english: "What size would you like?",
        audioText: "サイズはいかがしますか。",
        learnerPrompt: "You want a medium size. Choose a natural reply.",
        promptLanguage: "en",
        choices: [
          { id: "medium", label: "ミディアムでお願いします。", response: "はい、ミディアムですね。", nextBeat: 3, correct: true },
          { id: "small", label: "スモールでお願いします。", response: "That is a perfectly polite answer, but it orders the small size. Try ミディアム for medium.", nextBeat: 3 },
          { id: "greeting", label: "おはようございます。", response: "That is a good greeting, but the barista asked about size. Answer with ミディアムでお願いします。", nextBeat: 3 },
        ],
      },
      {
        id: "close",
        speaker: "Aoi",
        character: "Aoi",
        japanese: "できました。どうぞ。",
        reading: "できました。どうぞ。",
        english: "It’s ready. Here you go.",
        audioText: "できました。どうぞ。",
        promptLanguage: "ja",
        objective: "You used English intention → Japanese production twice. Add the two lines to your review queue next.",
      },
    ],
  },
];

export function getPilotEpisode(slug: string) {
  return PILOT_EPISODES.find((episode) => episode.slug === slug) ?? null;
}
