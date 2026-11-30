import fs from "node:fs";
import { JSDOM } from "jsdom";
import study from "../src/lib/public-study.ts";
import grammar from "../src/lib/content/data/grammar-jlpt.ts";
const {base,paths}=study;
const root=(process.env.NEXT_DIST_DIR||".next")+"/server/app";
const titles=new Set(), descriptions=new Set(), headings=new Set();
const doc=p=>new JSDOM(fs.readFileSync(root+(p==="/"?"/index":p)+".html","utf8")).window.document;
const sitemap=fs.readFileSync(root+"/sitemap.xml.body","utf8");
const seen=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
for(const p of paths){
  const d=doc(p);
  for(const [value,set] of [[d.title,titles],[d.querySelector("h1")?.textContent,headings],[d.querySelector('meta[name="description"]')?.content,descriptions]]){
    if(!value || set.has(value)) throw Error(p+" missing or duplicate metadata: "+value);
    set.add(value);
  }
  if(!seen.delete(base+p) || d.querySelector('link[rel="canonical"]')?.href!==base+p || d.querySelector('meta[content*="noindex"]')) throw Error("Index mismatch "+p);
}
if(seen.size) throw Error("Unexpected sitemap entries");
const report=["# Grammar quality gate","Five-word shingles, paragraph Jaccard threshold 0.8. Reference pages stay excluded pending editorial expansion.",""];
const shingles=text=>{const w=text.toLowerCase().split(/\s+/);return new Set(w.slice(4).map((_,i)=>w.slice(i,i+5).join(" ")))};
const others=[];
for(const g of grammar.GRAMMAR_JLPT){
  const p="/jlpt/"+g.jlpt.toLowerCase()+"/grammar/"+g.slug,d=doc(p);
  const indexed=paths.includes(p);
  if(indexed && (d.querySelectorAll("p[lang=ja] ruby").length<5 || d.querySelectorAll("p[lang=ja]").length<5 || !g.commonMistakes || new Set([...d.querySelectorAll("main p a")].map(a=>a.href)).size<3)) throw Error("Incomplete indexed lesson "+p);
  if((!indexed && !d.querySelector('meta[name="robots"]')?.content.includes("noindex")) || !d.querySelector("main")?.textContent.includes(g.summary)) throw Error("Draft leaked or missing "+p);
  const text=shingles(g.explanation);
  const duplicate=others.some(s=>{const intersect=[...s].filter(x=>text.has(x)).length;return intersect/(s.size+text.size-intersect)>0.8});
  if(indexed && duplicate) throw Error("Duplicate indexed explanation "+p);
  others.push(text);
  if(indexed){report.push("- "+p+" — indexable, expanded lesson");continue;}
  report.push("- "+p+" — "+(g.examples?.length||0)+" examples, "+(g.related?.length||0)+" related points, "+(g.commonMistakes?"mistakes included":"needs mistakes")+(duplicate?", similar explanation":""));
}
fs.writeFileSync("seo/quality-gate-report.md",report.join("\n")+"\n");
console.log(paths.length+" sitemap pages checked, "+grammar.GRAMMAR_JLPT.length+" grammar references checked.");
