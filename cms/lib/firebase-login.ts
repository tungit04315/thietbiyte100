/** Đăng nhập quản trị bằng tài khoản Firebase Authentication. Chỉ email trong FIREBASE_ADMIN_EMAILS được vào. */
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { getDb } from "./db";

/** Trả về id người dùng CMS nếu email được cấp quyền và Firebase xác nhận đúng mật khẩu. */
export async function firebaseAdminLogin(email: string, password: string): Promise<number | null> {
  const key = process.env.FIREBASE_API_KEY;
  const allowed = (process.env.FIREBASE_ADMIN_EMAILS ?? "").toLowerCase().split(/[\s,;]+/).filter(Boolean);
  if (!key || !allowed.includes(email)) return null;
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) return null;

  const db = getDb();
  const row = db.prepare("SELECT id, role FROM users WHERE email = ?").get(email) as { id: number; role: string } | undefined;
  if (row) {
    if (row.role !== "admin") db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(row.id);
    return row.id;
  }
  // Mật khẩu nội bộ ngẫu nhiên: tài khoản này chỉ đăng nhập được qua Firebase.
  const hash = bcrypt.hashSync(crypto.randomBytes(32).toString("hex"), 10);
  return Number(db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')").run(email.split("@")[0], email, hash).lastInsertRowid);
}
