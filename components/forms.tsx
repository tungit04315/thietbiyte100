"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useShop } from "./shop-data";
import { tel, vnd } from "@/lib/format";
import { useStore } from "./store";

type State = { s: "idle" | "sending" | "ok" | "fail"; text?: string; errors?: Record<string, string> };

function validate(d: Record<string, string>, required: string[]) {
  const e: Record<string, string> = {};
  for (const k of required) if (!d[k]?.trim()) e[k] = "Vui lòng điền mục này";
  if (d.phone && !/^(\+84|0)\d{9,10}$/.test(d.phone.replace(/[\s.\-]/g, ""))) e.phone = "Số điện thoại chưa đúng, ví dụ 0912 345 678";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Email chưa đúng định dạng";
  return e;
}

const done: Record<string, [string, string]> = {
  "dat-hang": ["Đã gửi yêu cầu đặt hàng", "Đơn chỉ được chốt sau khi nhân viên gọi xác nhận."],
  "bao-gia-si": ["Đã gửi yêu cầu báo giá", "Doanh nghiệp sẽ liên hệ lại với bạn."],
  "lien-he": ["Đã gửi liên hệ", "Doanh nghiệp sẽ liên hệ lại với bạn."],
};

function useSend(kind: keyof typeof done, required: string[], extra: () => Record<string, string> = () => ({}), onOk?: () => void) {
  const [st, setSt] = useState<State>({ s: "idle" });
  const { notify } = useStore();
  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = { ...(Object.fromEntries(new FormData(form)) as Record<string, string>), ...extra() };
    const errors = validate(data, required);
    if (Object.keys(errors).length) {
      setSt({ s: "idle", errors });
      (form.elements.namedItem(Object.keys(errors)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setSt({ s: "sending" });
    const text = Object.entries(data).filter(([k, v]) => v && k !== "website").map(([k, v]) => `${labels[k] || k}: ${v}`).join("\n");
    try {
      const r = await fetch("/api/yeu-cau/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, data }) });
      if (!r.ok) throw new Error();
      setSt({ s: "ok" }); form.reset(); onOk?.(); notify(...done[kind]);
    } catch { setSt({ s: "fail", text }); }
  }
  return { st, submit };
}

const labels: Record<string, string> = { name: "Họ và tên", company: "Công ty/cửa hàng", phone: "Số điện thoại", email: "Email", group: "Nhóm sản phẩm", qty: "Số lượng dự kiến", message: "Nội dung", address: "Địa chỉ nhận hàng", items: "Sản phẩm" };

function Field({ name, st, req, area, type = "text", auto }: { name: string; st: State; req?: boolean; area?: boolean; type?: string; auto?: string }) {
  const err = st.errors?.[name];
  const props = { id: `f-${name}`, name, className: "field", "aria-invalid": !!err, "aria-describedby": err ? `e-${name}` : undefined, autoComplete: auto, maxLength: area ? 1500 : 200 };
  return (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1 block text-sm font-semibold">{labels[name]}{req && " (bắt buộc)"}</label>
      {area ? <textarea {...props} rows={4} /> : <input {...props} type={type} />}
      {err && <p id={`e-${name}`} className="mt-1 text-sm text-red-700">{err}</p>}
    </div>
  );
}

function Result({ st, okText }: { st: State; okText: string }) {
  const { site } = useShop();
  if (st.s === "ok") return <p role="status" className="rounded-xl bg-green-50 p-4 text-green-900">{okText}</p>;
  if (st.s !== "fail") return null;
  return (
    <div role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950">
      <p className="font-bold">Chưa gửi được: hệ thống tiếp nhận chưa kết nối hoặc đang lỗi.</p>
      <p>Thông tin chưa đến doanh nghiệp. Bạn hãy gọi <a className="underline" href={tel(site.hotline)}>{site.hotline}</a> hoặc gửi nội dung qua email.</p>
      <a className="btn btn-ghost btn-sm mt-3" href={`mailto:${site.email}?subject=${encodeURIComponent("Yêu cầu từ website")}&body=${encodeURIComponent(st.text || "")}`}>Soạn email với nội dung này</a>
    </div>
  );
}

const Trap = () => <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />;
const Submit = ({ st, label }: { st: State; label: string }) => <button className="btn btn-accent w-full" disabled={st.s === "sending"}>{st.s === "sending" ? "Đang gửi…" : label}</button>;

export function QuoteForm() {
  const { categories, products } = useShop();
  const sp = useSearchParams();
  const [picked, setPicked] = useState<Record<string, number>>({});
  useEffect(() => { const s = sp.get("sp"); if (s && products.some((p) => p.slug === s)) setPicked((v) => ({ ...v, [s]: v[s] || 10 })); }, [sp]);
  const items = () => ({ items: Object.entries(picked).map(([s, n]) => `${products.find((p) => p.slug === s)?.name} x ${n}`).join("; ") });
  const { st, submit } = useSend("bao-gia-si", ["name", "phone", "group"], items, () => setPicked({}));
  return (
    <form noValidate onSubmit={submit} className="card relative grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
      <Trap />
      <Field name="name" st={st} req auto="name" /><Field name="company" st={st} auto="organization" />
      <Field name="phone" st={st} req type="tel" auto="tel" /><Field name="email" st={st} type="email" auto="email" />
      <div><label htmlFor="f-group" className="mb-1 block text-sm font-semibold">Nhóm sản phẩm quan tâm (bắt buộc)</label>
        <select id="f-group" name="group" className="field" defaultValue="" aria-invalid={!!st.errors?.group}><option value="" disabled>Chọn nhóm</option>{categories.map((c) => <option key={c.slug}>{c.name}</option>)}<option>Nhiều nhóm sản phẩm</option></select>
        {st.errors?.group && <p className="mt-1 text-sm text-red-700">{st.errors.group}</p>}</div>
      <Field name="qty" st={st} />
      <div className="sm:col-span-2">
        <label htmlFor="pick" className="mb-1 block text-sm font-semibold">Thêm sản phẩm cần báo giá (chọn nhiều được)</label>
        <select id="pick" className="field" value="" onChange={(e) => setPicked({ ...picked, [e.target.value]: picked[e.target.value] || 10 })}><option value="">Chọn sản phẩm để thêm</option>{products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select>
        <ul className="mt-2 grid gap-2">{Object.entries(picked).map(([s, n]) => { const name = products.find((p) => p.slug === s)?.name; return (
          <li key={s} className="flex items-center gap-2 rounded-xl bg-mist p-2 text-sm"><span className="flex-1">{name}</span>
            <input type="number" min={1} value={n} aria-label={`Số lượng ${name}`} onChange={(e) => setPicked({ ...picked, [s]: Math.max(1, Number(e.target.value)) })} className="field !w-24" />
            <button type="button" className="px-2 py-2 text-blue" onClick={() => { const c = { ...picked }; delete c[s]; setPicked(c); }}>Bỏ</button></li>); })}</ul>
      </div>
      <div className="sm:col-span-2"><Field name="message" st={st} area /></div>
      <div className="grid gap-3 sm:col-span-2"><Submit st={st} label="Gửi yêu cầu báo giá" /><Result st={st} okText="Đã gửi yêu cầu báo giá. Doanh nghiệp sẽ liên hệ lại theo số điện thoại bạn để lại." />
        <p className="text-xs text-ink/70">Thông tin chỉ dùng để phản hồi yêu cầu này. Xem <Link className="underline" href="/chinh-sach/bao-mat/">chính sách bảo mật</Link>.</p></div>
    </form>
  );
}

export function ContactForm() {
  const { st, submit } = useSend("lien-he", ["name", "phone", "message"]);
  return (
    <form noValidate onSubmit={submit} className="card relative grid gap-4 p-5 sm:p-7">
      <Trap /><Field name="name" st={st} req auto="name" /><Field name="phone" st={st} req type="tel" auto="tel" /><Field name="email" st={st} type="email" auto="email" /><Field name="message" st={st} req area />
      <Submit st={st} label="Gửi liên hệ" /><Result st={st} okText="Đã gửi. Doanh nghiệp sẽ liên hệ lại với bạn." />
    </form>
  );
}

export function CartView() {
  const { products } = useShop();
  const { cart, set, clear, ready } = useStore();
  const lines = Object.entries(cart).map(([s, n]) => ({ p: products.find((p) => p.slug === s)!, n })).filter((l) => l.p);
  const total = lines.reduce((a, l) => a + l.p.price * l.n, 0);
  const { st, submit } = useSend("dat-hang", ["name", "phone", "address"], () => ({ items: lines.map((l) => `${l.p.code} ${l.p.name} x ${l.n}`).join("; ") }), clear);
  if (!ready) return <p className="wrap py-10">Đang tải giỏ hàng…</p>;
  if (st.s === "ok") return <div className="wrap pb-16"><Result st={st} okText="Đã gửi yêu cầu đặt hàng. Đơn chỉ được chốt sau khi nhân viên gọi xác nhận." /></div>;
  if (!lines.length) return <div className="wrap pb-16"><div className="card p-10 text-center"><p>Giỏ hàng đang trống.</p><Link className="btn btn-primary mt-4" href="/san-pham/">Xem sản phẩm</Link></div></div>;
  return (
    <div className="wrap grid gap-6 pb-16 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <ul className="grid gap-3">{lines.map(({ p, n }) => (
          <li key={p.slug} className="card flex gap-3 p-3">
            <img src={p.images[0]} alt="" width={96} height={96} className="size-20 rounded-xl sm:size-24" />
            <div className="min-w-0 flex-1"><Link href={`/san-pham/${p.slug}/`} className="font-bold text-navy">{p.name}</Link><p className="text-blue">{vnd(p.price)}{p.demo && " (DEMO)"}</p>
              <div className="mt-2 flex items-center gap-2"><button type="button" className="iconbtn border border-line" aria-label={`Giảm ${p.name}`} onClick={() => set(p.slug, n - 1)}>−</button><span className="w-8 text-center">{n}</span><button type="button" className="iconbtn border border-line" aria-label={`Tăng ${p.name}`} onClick={() => set(p.slug, n + 1)}>+</button>
                <button type="button" className="ml-auto py-2 text-sm text-blue underline" onClick={() => set(p.slug, 0)}>Xóa</button></div></div>
          </li>))}</ul>
        <p className="mt-4 flex justify-between text-xl font-extrabold text-navy"><span>Tạm tính</span><span>{vnd(total)}</span></p>
        <p className="text-sm text-ink/70">Chưa gồm phí giao hàng. Nhân viên xác nhận giá và tình trạng hàng trước khi chốt đơn.</p>
      </div>
      <form noValidate onSubmit={submit} className="card relative grid h-fit gap-4 p-5">
        <h2 className="text-xl font-bold text-navy">Thông tin đặt hàng</h2><Trap />
        <Field name="name" st={st} req auto="name" /><Field name="phone" st={st} req type="tel" auto="tel" /><Field name="address" st={st} req auto="street-address" /><Field name="message" st={st} area />
        <Submit st={st} label="Gửi yêu cầu đặt hàng" /><Result st={st} okText="" />
      </form>
    </div>
  );
}
