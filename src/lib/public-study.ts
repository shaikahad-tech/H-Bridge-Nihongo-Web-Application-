export const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hbridgeedu.vercel.app";
export const levels = ["n5", "n4", "n3", "n2", "n1"];
export const subjects = ["grammar", "kanji", "vocabulary"];
export const paths = ["/", "/jlpt/n5/grammar/wa-topic", "/about", "/credits", "/editorial-policy", "/guides/reviewing-mistakes", "/terms", "/privacy", "/cookies", ...levels.flatMap(level => [`/jlpt/${level}`, ...subjects.map(subject => `/jlpt/${level}/${subject}`)])];
export function pageMeta(title: string, description: string, path: string) {
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path } };
}
