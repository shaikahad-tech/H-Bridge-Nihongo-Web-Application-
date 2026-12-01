import { topicExamples, topicPractice } from "@/lib/topic-lesson";
import { toRubyHtml } from "@/lib/grammar/furigana";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GRAMMAR_JLPT } from "@/lib/content/data/grammar-jlpt";
import { KANJI } from "@/lib/content/data/kanji";
import { VOCAB } from "@/lib/content/data/vocab";
import { base, levels, subjects, paths, pageMeta } from "@/lib/public-study";

const notes: Record<string,[string,string]> = {
  about: ["About H-Bridge","H-Bridge is a Japanese learning studio developed by Shaik Ahad. Explore Japanese grammar patterns here, then sign in to practise reading, listening and spaced review."],
  credits: ["Content credits","Grammar explanations and examples come from the H-Bridge study guide. Its level groupings draw on Jonathan Waller’s community JLPT lists at Tanos. The public reading and vocabulary selections use the studio’s small seed collection. Tanos licenses its free level lists under Creative Commons Attribution."],
  "editorial-policy":["How H-Bridge prepares lessons","H-Bridge uses AI to draft some learning materials. The grammar pack records editorial sign-off separately. Report a confusing explanation with the page address, the Japanese phrase and your suggested correction."],
  "guides/reviewing-mistakes":["How to review a missed JLPT question","Keep the sentence you missed and cover the answer. Decide whether you missed a reading, a word meaning, or the relationship between clauses. Practise that one decision again in a different sentence."]
};
const examSections: Record<string,string> = {
  N5:"Vocabulary 20 minutes, grammar and reading 40 minutes, listening 30 minutes.",
  N4:"Vocabulary 25 minutes, grammar and reading 55 minutes, listening 35 minutes.",
  N3:"Vocabulary 30 minutes, grammar and reading 70 minutes, listening 40 minutes.",
  N2:"Vocabulary, grammar and reading share 105 minutes. Listening takes 50 minutes.",
  N1:"Vocabulary, grammar and reading share 110 minutes. Listening takes 55 minutes."
};
const plans: Record<string,string> = {
  N5:"Build a short introduction. Mark the topic with は, then change a noun sentence into a question with か. Read it aloud before adding a new word.",
  N4:"Retell a short sequence. Link two actions with a て-form, then change their order and check whether the meaning still fits.",
  N3:"Read a paragraph twice. First underline the writer’s conclusion. Then identify the connector that changes a reason into a contrast.",
  N2:"Compare two short accounts of the same event. Mark which details each writer states directly and which conclusions you have to infer.",
  N1:"Compare an editorial with a formal notice. Trace how certainty and register change the force of a claim even when both writers describe the same event."
};
type Props = { params: Promise<{studyPath:string[]}> };
export const dynamicParams=false;
const details=GRAMMAR_JLPT.map(g=>"/jlpt/"+g.jlpt.toLowerCase()+"/grammar/"+g.slug);
export function generateStaticParams() {
  return [...paths.filter(p=>p.startsWith("/jlpt/") || p.slice(1) in notes),...details.filter(p=>!paths.includes(p))].map(p=>({studyPath:p.slice(1).split("/")}));
}
function content(parts:string[]) {
  const key=parts.join("/"), level=(parts[1]??"").toUpperCase(), subject=parts[2];
  const point=parts[3]?GRAMMAR_JLPT.find(g=>g.slug===parts[3] && g.jlpt===level):undefined;
  if(notes[key]) return {title:notes[key][0],description:notes[key][1],level,subject,point};
  if(parts[0]!=="jlpt" || !levels.includes(level.toLowerCase()) || (subject && !subjects.includes(subject)) || (parts[3] && !point)) notFound();
  const title=point ? point.title+" Meaning and Usage (JLPT "+level+")" : "JLPT "+level+" "+(subject ? subject[0]!.toUpperCase()+subject.slice(1)+" Study List" : "Study Guide");
  const description=point?.summary ?? (subject ? "Explore "+level+" "+subject+" through this selection from H-Bridge’s study collection. "+plans[level] : plans[level])!;
  return {title,description,level,subject,point};
}
export async function generateMetadata({params}:Props){
  const {studyPath}=await params;
  const {title,description,point}=content(studyPath);
  return {...pageMeta(title,description,"/"+studyPath.join("/")), ...(point && !paths.includes("/"+studyPath.join("/"))?{robots:{index:false,follow:true}}:{})};
}
export default async function StudyResource({params}:Props){
  const {studyPath}=await params;
  const {title,description,level,subject,point}=content(studyPath);
  const key=studyPath.join("/"), hub="/jlpt/"+level.toLowerCase();
  const crumbs=[...(subject?[[level,hub]]:[]),...(point?[["Grammar",hub+"/grammar"]]:[]),[title,"/"+key]];
  const schema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map(([name,url],i)=>({"@type":"ListItem",position:i+1,name,item:base+url}))};
  return <main className="mx-auto max-w-3xl space-y-7 px-6 py-12 leading-7 [&_a]:underline [&_h2]:text-xl [&_h2]:font-semibold">
    {crumbs.length>1 && <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3">{crumbs.map(([name,url])=><Link key={url} href={url!}>{name}</Link>)}</nav>}
    {crumbs.length>1 && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>}
    <h1 className="text-4xl font-semibold leading-tight">{title}</h1><p>{description}</p>
    {key.startsWith("jlpt/") && <p>Level labels are community study groupings. Sample words and patterns may appear at other levels.</p>}
    {key.startsWith("jlpt/") && !subject && <><nav aria-label="JLPT levels" className="flex flex-wrap gap-5">{levels.map(l=><Link key={l} href={"/jlpt/"+l}>{l.toUpperCase()}</Link>)}</nav><nav className="flex gap-5">{subjects.map(s=><Link key={s} href={hub+"/"+s}>{level} {s}</Link>)}</nav><h2>Test sections</h2><p>{examSections[level]}</p><a href="https://www.jlpt.jp/e/guideline/testsections.html">Official test sections and time limits</a></>}
    {subject==="grammar" && !point && <ul>{GRAMMAR_JLPT.filter(g=>g.jlpt===level).map(g=><li key={g.slug}><Link href={hub+"/grammar/"+g.slug}>{g.title}</Link> · {g.summary}</li>)}</ul>}
    {subject==="kanji" && <dl>{KANJI.filter(k=>k.jlpt===level).map(k=><div key={k.literal} className="border-b py-3"><dt lang="ja">{k.literal} · {[...(k.on ?? []),...(k.kun ?? [])].join("、")}</dt><dd>{k.meanings.join(", ")}. {k.mnemonic}</dd></div>)}</dl>}
    {subject==="vocabulary" && <dl>{VOCAB.filter(v=>v.jlpt===level).map(v=><div key={v.word+v.reading} className="border-b py-3"><dt lang="ja">{v.word} · {v.reading}</dt><dd>{v.meanings.join(", ")}</dd></div>)}</dl>}
    {point && <><h2>Formation</h2><p>{point.structure}</p><p>{point.explanation}</p><p>{point.usageNotes}</p><h2>Examples</h2>{point.slug==="wa-topic" ? topicExamples.map(([jp,en,note])=><div key={jp}><p lang="ja" dangerouslySetInnerHTML={{__html:toRubyHtml(jp!)}}/><p>{en}</p><p>{note}</p></div>) : point.examples?.map(e=><p key={e.japanese}><span lang="ja">{e.japanese}</span><br/>{e.english}</p>)}{point.commonMistakes && <><h2>Common mistakes</h2><p>{point.commonMistakes}</p></>}{point.slug==="wa-topic" && <><h2>Using は in conversation</h2><p>Use は in casual or polite speech. The sentence ending carries the politeness. In an introduction, pronounce the particle wa even though it is written with the kana for ha. When answering “who?”, use が to identify the person.</p><h2>Practice</h2>{topicPractice.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p><Link href="/jlpt/n5/grammar/mo-also">も adds another case</Link> where は can introduce a contrast.</p></>}{point.related?.map(r=>{const g=GRAMMAR_JLPT.find(x=>x.slug===r.slug);return g?<p key={r.slug}><Link href={"/jlpt/"+g.jlpt.toLowerCase()+"/grammar/"+g.slug}>{g.title}</Link> · {r.note || g.summary}</p>:null;})}</>}
    {key==="credits" && <a href="https://www.tanos.co.uk/jlpt/sharing/">Jonathan Waller’s Japanese Language Resources</a>}
    {key==="guides/reviewing-mistakes" && <><h2>Try a location contrast</h2><p><span lang="ja">図書館にいます。</span> locates a person in the library. <span lang="ja">図書館で読みます。</span> locates the act of reading. Cover both particles and explain what each verb describes before filling the gap.</p><h2>Check again tomorrow</h2><p>Replace the library with a classroom. If you can choose both particles and explain why, move on. If you can only remember the original sentence, keep the contrast in your review queue.</p></>}
    <footer className="flex flex-wrap gap-4 border-t pt-5"><Link href="/dashboard">Practise in the studio</Link><a href="mailto:techtube374@gmail.com">Report an error</a></footer>
  </main>;
}
