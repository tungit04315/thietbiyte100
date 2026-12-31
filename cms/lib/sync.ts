/**
 * Giữ database SQLite của CMS trên Firestore: tải bản mới trước mỗi lượt truy cập, lưu lại khi có thay đổi.
 * Phù hợp cho demo ít người sửa cùng lúc: hai lượt ghi trùng nhau thì lượt sau bị bỏ (có ghi log).
 */
import fs from "node:fs";
import path from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { closeDb, DB_FILE, getDb } from "./db";
import { cloudEnabled, store } from "./firebase";

const CHUNK = 700 * 1024; // mỗi tài liệu Firestore tối đa 1MB
const state = { version: 0, saved: -1 };
let queue: Promise<unknown> = Promise.resolve();
const locked = <T>(fn: () => Promise<T>) => { const run = queue.then(fn, fn); queue = run.catch(() => {}); return run; };
const changes = () => (getDb().prepare("SELECT total_changes() AS n").get() as { n: number }).n;

export const pullDb = () => locked(async () => {
  if (!cloudEnabled()) return;
  const fire = store();
  const meta = (await fire.doc("cms/db").get()).data();
  if (!meta || meta.version === state.version) return;
  const parts = await Promise.all(Array.from({ length: meta.chunks }, (_, i) => fire.doc(`cms_chunks/${meta.version}_${i}`).get()));
  const file = gunzipSync(Buffer.concat(parts.map((p) => p.data()!.data as Buffer)));
  closeDb();
  for (const ext of ["-wal", "-shm"]) fs.rmSync(DB_FILE + ext, { force: true });
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, file);
  state.version = meta.version;
  state.saved = changes();
});

export const pushDb = () => locked(async () => {
  if (!cloudEnabled()) return;
  const now = changes();
  if (state.version && now === state.saved) return;
  const data = gzipSync(getDb().serialize());
  const chunks = Math.ceil(data.length / CHUNK);
  const version = Date.now();
  const fire = store();
  const old = await fire.runTransaction(async (tx) => {
    const meta = (await tx.get(fire.doc("cms/db"))).data();
    if ((meta?.version ?? 0) !== state.version) return null;
    for (let i = 0; i < chunks; i++) tx.set(fire.doc(`cms_chunks/${version}_${i}`), { data: data.subarray(i * CHUNK, (i + 1) * CHUNK) });
    tx.set(fire.doc("cms/db"), { version, chunks });
    return { version: meta?.version as number | undefined, chunks: (meta?.chunks ?? 0) as number };
  });
  if (!old) { console.error("[CMS] Có người vừa lưu trước, thay đổi này chưa được ghi. Hãy thao tác lại."); state.version = 0; return; }
  state.version = version;
  state.saved = now;
  await Promise.all(Array.from({ length: old.chunks }, (_, i) => fire.doc(`cms_chunks/${old.version}_${i}`).delete()));
});
