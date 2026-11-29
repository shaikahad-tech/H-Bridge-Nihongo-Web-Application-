import { GRAMMAR_JLPT } from "../content/data/grammar-jlpt";

type Unit = [title: string, points: string, prompt: string, feedback: string];

export const STUDY_GUIDE: Record<"N4" | "N3" | "N2" | "N1", Unit[]> = {
  N4: [
    ["Ability and experience", "potential-form koto-ga-dekiru ta-koto-ga-aru", "Does 泳いだことがある tell you the speaker can swim well?", "It establishes past experience. 泳げる states ability, and neither expression tells you how well."],
    ["Plans and intentions", "volitional you-to-omou tsumori", "How does 帰ろう differ from 帰るつもりです?", "帰ろう can be a proposal or a decision to leave. 帰るつもりです reports an intention."],
    ["Permission and obligation", "nakereba-naranai nakute-mo-ii", "A teacher says 明日は来なくてもいいです. Must you stay away?", "Attendance is optional. The teacher has lifted an obligation."],
    ["Four ways to say if", "to-conditional ba-conditional tara-conditional nara-conditional", "Which fits a request on arrival: 着くと電話してください or 着いたら電話してください?", "着いたら電話してください. たら sets the time for the request. と normally introduces an automatic or habitual consequence."],
    ["Whose action is it?", "passive causative hoshii-te ageru-kureru-morau", "Who reads in 弟にこの本を読んでほしい?", "The younger brother would read. The speaker expresses a wish about his action."],
    ["Degree, likelihood and timing", "sugiru yasui-nikui deshou tokoro", "Which means easy to read: 読みすぎる or 読みやすい?", "読みやすい describes ease. 読みすぎる says someone reads too much."],
  ],
  N3: [
    ["Hearsay and appearances", "souda-hearsay souda-appearance rashii you-da", "Compare 雨が降りそうだ and 雨が降るそうだ. Which reports a forecast?", "降るそうだ relays information. 降りそうだ gives an impression from the situation, such as dark clouds."],
    ["Goals, habits and change", "youni-suru youni-naru tame-ni youni-purpose", "Compare 毎日読むようにしている with 読めるようになった.", "The first describes a deliberate habit. The second describes gaining the ability to read."],
    ["Expectation and uncertainty", "hazu kamoshirenai noni-although", "The timetable says the bus arrives now. Why say 来るはずだ?", "The timetable supports an expectation. 来るかもしれない only presents a possibility."],
    ["Sequence and description", "noun-modifying bakari tokoro-de-verb te-shimau", "How does 予約しておいた explain a reservation?", "It was made in preparation for a later need. 予約してしまった instead emphasizes completion and may express regret."],
  ],
  N2: [
    ["Drawing conclusions", "wake-da ni-chigainai you-ni-natteiru mono-da", "You discover the windows were open and say 寒いわけだ. What changed?", "You now understand why it is cold. The sentence connects the fact to an explanation."],
    ["Conditions and comparisons", "kagiri sae wari-ni", "In 水さえあれば育つ, is water one example or a sufficient condition?", "The さえ〜ば construction presents water as sufficient under the circumstances."],
    ["Time and opportunity", "tabi-ni uchi-ni aida-ni totan", "Why say 温かいうちに食べてください?", "The food will cool. うちに identifies an opportunity before that state changes."],
    ["Explaining causes", "you-ni-mieru okage-de", "Which fits thanking a teacher for passing: 先生のおかげで or 先生のせいで?", "おかげで credits the teacher for a favorable result. せいで usually assigns blame."],
  ],
  N1: [
    ["Necessity and impossibility", "zaru-o-enai you-ga-nai gatai", "Compare 説明しようがない and 説明せざるを得ない.", "The first says there is no way to explain. The second says circumstances compel an explanation."],
    ["Limiting a claim", "ni-suginai to-iu-mono-dewa-nai nagara-mo", "What does 高ければいいというものではない reject?", "It rejects price as a sufficient criterion for quality. It does not claim that all expensive things are poor."],
    ["Scope, means and purpose", "ni-kakawarazu wo-tooshite beku", "In 年齢にかかわらず応募できる, does age affect eligibility?", "応募 is open regardless of age. The expression removes age as a condition."],
    ["Emphasis and evaluation", "koto-ka matomo to-aimatte de-ara-nai", "In 景色と相まって音楽が印象に残った, what role does the scenery play?", "It works together with the music to produce the impression. と相まって highlights the combined effect."],
  ],
};

export function guideUnits(level: keyof typeof STUDY_GUIDE) {
  return STUDY_GUIDE[level].map(([title, slugs, prompt, feedback]) => ({
    title, prompt, feedback, points: slugs.split(" ").map(slug => {
      const point = GRAMMAR_JLPT.find(p => p.slug === slug && p.jlpt === level);
      if (!point) throw new Error(`Missing study guide point: ${level}/${slug}`);
      return point;
    }),
  }));
}
