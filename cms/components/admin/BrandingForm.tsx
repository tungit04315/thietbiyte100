"use client";

import { FormFrame } from "./FormFrame";
import { ImageDrop, Panel, TextField } from "./ConfigKit";
import { RichEditor } from "./RichEditor";
import { saveBranding } from "@/app/admin/branding-actions";
import type { BrandingCfg } from "@cms/lib/settings";

/** Biểu mẫu Logo, Favicon và nội dung chân trang (có bộ công cụ soạn thảo). */
export function BrandingForm({ cfg }: { cfg: BrandingCfg }) {
  return (
    <FormFrame action={saveBranding} exitHref="/admin">
      {({ fe, markDirty }) => (
        <>
          <Panel title="Tên cạnh logo">
            <TextField id="siteName" label="Dòng 1: Tên doanh nghiệp" defaultValue={cfg.siteName} maxLength={80}
              hint="Hiển thị in hoa cạnh logo và ở dòng bản quyền. Để trống: lấy tên trong Cấu hình chung." />
            <TextField id="tagline" label="Dòng 2: Mô tả ngắn" defaultValue={cfg.tagline} maxLength={120} placeholder="Dụng cụ, thiết bị và vật tư y tế"
              hint="Để trống: dùng dòng mô tả mặc định." />
          </Panel>

          <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
            <Panel title="Logo">
              <ImageDrop name="logo" current={cfg.logo} error={fe.logo}
                hint="Khuyến nghị: ảnh vuông 256 × 256px hoặc ngang tối đa 2,5:1 (ví dụ 330 × 132px), nền trong suốt (jpg, png, webp, gif, avif; tối đa 2MB)." />
              <p className="text-xs text-muted">Thay biểu tượng khiên ở đầu trang (nền trắng) và chân trang (nền xanh đậm). Nên dùng logo nền trong suốt. Chưa tải logo: dùng biểu tượng khiên mặc định.</p>
            </Panel>
            <Panel title="Favicon">
              <ImageDrop name="favicon" current={cfg.favicon} error={fe.favicon}
                hint="Khuyến nghị: ảnh vuông 512 × 512 px (png, webp, jpg; tối đa 1MB)." />
              <p className="text-xs text-muted">Biểu tượng trên tab trình duyệt và kết quả tìm kiếm. Định dạng .ico và .svg chưa được hỗ trợ; hãy dùng PNG. Trình duyệt có thể mất vài phút để hiển thị favicon mới.</p>
            </Panel>
          </div>

          <Panel title="Nội dung footer">
            <div>
              <label htmlFor="footer-editor" className="label">Nội dung giới thiệu ở cột đầu chân trang</label>
              <RichEditor id="footer-editor" name="footerHtml" defaultValue={cfg.footerHtml} onDirty={markDirty} />
              <p className="mt-1 text-xs text-muted">Để trống: dùng đoạn giới thiệu mặc định. Cột Liên hệ lấy từ Cấu hình chung.</p>
            </div>
            <TextField id="copyright" label="Dòng bản quyền (dưới cùng)" defaultValue={cfg.copyright} maxLength={300} error={fe.copyright}
              hint="Dùng {year} cho năm hiện tại và {name} cho tên công ty." />
          </Panel>
        </>
      )}
    </FormFrame>
  );
}
