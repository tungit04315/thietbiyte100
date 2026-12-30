# Website thiết bị, dụng cụ và vật tư y tế

Next.js + TypeScript + Tailwind CSS.

## Chạy thử trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
cp .env.example .env.local
npm run dev        # mở http://localhost:3000
```

Bản chạy thật: `npm run build` rồi `npm start`, hoặc đưa lên Vercel/VPS.

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Tên doanh nghiệp, hotline, Zalo, email, địa chỉ, banner, thương hiệu phân phối | `content/site.json` |
| Danh mục (ẩn bằng `"visible": false`, sắp xếp bằng `order`) | `content/categories.json` |
| Sản phẩm, giá, ảnh, tồn kho | `content/products.json` |
| Bài viết | `content/posts.json` |
| Chính sách | `content/policies.json` |

Sửa xong cần build lại (Vercel tự làm khi đẩy code).

- `name`: điền tên doanh nghiệp. Tên tự hiện ở logo, giới thiệu, chân trang và Schema Organization.
- `zaloUrl`: dán đường dẫn Zalo chính thức (thử trên điện thoại trước). Để trống thì nút Zalo chỉ sao chép số.
- Sản phẩm thật: đổi `"demo": false`, thay ảnh, giá, thông số. Khi đó trang mới được Google lập chỉ mục, vào sitemap và có Schema Product.
- `inStock`: `null` là không hiển thị, `true`/`false` là còn/hết hàng.
- Logo: `public/logo/` (file logo ngang cần điền tên), biểu tượng trong `components/ui.tsx` và `app/icon.svg`.

## Nhận đơn hàng, yêu cầu báo giá, liên hệ

Đặt `LEAD_WEBHOOK_URL`. Máy chủ gửi POST JSON `{kind, data, at}`, `kind` là `dat-hang`, `bao-gia-si` hoặc `lien-he`.
Có thể dùng Google Apps Script (ghi vào Google Sheet), Make, n8n hoặc CRM. Nơi nhận phải trả mã 2xx.
Chưa cấu hình thì form báo "chưa gửi được" và gợi ý gọi điện/email.

## Chưa có trong bản này

- Trang quản trị (CMS), cơ sở dữ liệu, quản lý đơn hàng và khách sỉ.
- Đăng nhập tài khoản đối tác, thanh toán trực tuyến.
- CAPTCHA chống spam (mới có giới hạn tần suất cơ bản).

Toàn bộ trang lấy dữ liệu qua `lib/data.ts` và các file trong `content/`; khi nối CMS cần sửa lớp dữ liệu này và các component đang đọc trực tiếp `content/site.json`.

## Trước khi mở bán

1. Thay ảnh minh họa bằng ảnh thật; xóa dữ liệu DEMO; viết đủ các trang chính sách.
2. Trang thiết bị y tế: kiểm tra phân loại (A, B, C, D), điều kiện mua bán, số lưu hành và kê khai giá theo quy định hiện hành (Nghị định 98/2021/NĐ-CP và các văn bản sửa đổi).
3. Website bán hàng: kiểm tra thủ tục theo Luật Thương mại điện tử 2025 và Nghị định 248/2026/NĐ-CP.
4. Đặt `NEXT_PUBLIC_SITE_URL`, khai báo Search Console, gửi `sitemap.xml`.
# thietbiyte100
