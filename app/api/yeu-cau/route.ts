// Chuyển yêu cầu (đơn hàng, báo giá sỉ, liên hệ) tới LEAD_WEBHOOK_URL.
// Chưa cấu hình thì trả 503 để giao diện báo "chưa gửi được", không giả vờ thành công.
const KINDS = ["dat-hang", "bao-gia-si", "lien-he"];
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) return Response.json({ error: "not_configured" }, { status: 503 });

  // Giới hạn tần suất cơ bản (theo từng tiến trình). Nên bổ sung WAF/CAPTCHA khi chạy thật.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) return Response.json({ error: "rate_limited" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const raw = await req.text();
  if (raw.length > 10_000) return Response.json({ error: "too_large" }, { status: 413 });
  let body: { kind?: string; data?: Record<string, unknown> };
  try { body = JSON.parse(raw); } catch { return Response.json({ error: "bad_json" }, { status: 400 }); }
  const d = body.data || {};
  if (d.website) return Response.json({ error: "spam" }, { status: 400 });
  const phone = String(d.phone || "").replace(/[\s.\-]/g, "");
  if (!KINDS.includes(body.kind || "") || !String(d.name || "").trim() || !/^(\+84|0)\d{9,10}$/.test(phone))
    return Response.json({ error: "invalid" }, { status: 400 });

  const clean = Object.fromEntries(Object.entries(d).filter(([k]) => ["name", "company", "phone", "email", "group", "qty", "message", "address", "items"].includes(k)).map(([k, v]) => [k, String(v).slice(0, 1500)]));
  try {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: body.kind, data: clean, at: new Date().toISOString() }), signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error();
  } catch { return Response.json({ error: "upstream" }, { status: 502 }); }
  return Response.json({ ok: true });
}
