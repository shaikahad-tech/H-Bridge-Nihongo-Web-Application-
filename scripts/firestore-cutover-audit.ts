/** Rerunnable inventory of runtime modules still coupled to the old SQL layer. */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), "src");
const files: string[] = [];
function visit(dir: string) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) visit(path);
    else if (/\.(ts|tsx)$/.test(item.name) && !/\.(test|spec)\.tsx?$/.test(item.name)) files.push(path);
  }
}
visit(root);

const coupled = files.flatMap((file) => {
  const text = readFileSync(file, "utf8");
  const hits = (text.match(/\bprisma\.[A-Za-z_$]+|@prisma\/client|\bgetCurrentUserId\s*\(/g) ?? []).length;
  return hits ? [{ file: relative(process.cwd(), file), references: hits }] : [];
}).sort((a, b) => b.references - a.references || a.file.localeCompare(b.file));

console.log(JSON.stringify({ runtimeModules: coupled.length, references: coupled.reduce((sum, row) => sum + row.references, 0), modules: coupled }, null, 2));
if (process.argv.includes("--fail") && coupled.length) process.exitCode = 1;
