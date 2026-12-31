import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@cms/lib/db";
import { ensureLocal, MIME_BY_EXT, UPLOAD_NAME_RE } from "@cms/lib/uploads";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!UPLOAD_NAME_RE.test(name)) return new Response(null, { status: 404 });
  try {
    await ensureLocal(name);
    const data = await fs.readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), { headers: { "Content-Type": MIME_BY_EXT[name.split(".")[1]], "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new Response(null, { status: 404 });
  }
}
