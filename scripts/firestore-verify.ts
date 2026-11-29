/** Verify every staged Firestore chunk against its recorded count and SHA-256. */
import { createHash } from "node:crypto";
import { loadEnvConfig } from "@next/env";
import { getFirestore } from "firebase-admin/firestore";
import { getFirebaseAdminApp } from "../src/lib/firebase/admin";

loadEnvConfig(process.cwd());
const db = getFirestore(getFirebaseAdminApp());

async function main() {
  const models = await db.collection("_migration").get();
  let rows = 0;
  let chunks = 0;
  for (const model of models.docs) {
    const expectedRows = model.get("rows") as number;
    const expectedChunks = model.get("chunks") as number;
    const docs = await model.ref.collection("chunks").get();
    if (docs.size !== expectedChunks) throw new Error(`${model.id}: chunk count mismatch`);
    let actualRows = 0;
    for (const doc of docs.docs) {
      const payload = doc.get("payload") as string;
      if (typeof payload !== "string") throw new Error(`${model.id}: missing payload`);
      const digest = createHash("sha256").update(payload).digest("hex");
      if (digest !== doc.get("sha256")) throw new Error(`${model.id}: checksum mismatch`);
      const parsed: unknown = JSON.parse(payload);
      if (!Array.isArray(parsed) || parsed.length !== doc.get("count")) throw new Error(`${model.id}: row count mismatch`);
      actualRows += parsed.length;
    }
    if (actualRows !== expectedRows) throw new Error(`${model.id}: model row count mismatch`);
    rows += actualRows;
    chunks += docs.size;
    console.log(`${model.id}: ${actualRows} rows, ${docs.size} chunks verified`);
  }
  console.log(`Verified ${models.size} models, ${rows} rows, ${chunks} data chunks`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
