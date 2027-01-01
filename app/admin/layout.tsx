import { pullDb } from "@cms/lib/sync";
import { siteIdentity } from "@cms/lib/identity";
import type { Metadata, Viewport } from "next";
import "./cms.css";
import { SITE } from "@cms/lib/config";
import { getBranding, getCompany, gscToken } from "@cms/lib/settings";
import { Toaster } from "@cms/components/toast/Toaster";

// Dữ liệu cửa hàng (giá, tồn kho, đăng nhập) luôn được render mới theo từng yêu cầu.
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1f3a",
};

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – Thiết bị, dụng cụ và vật tư y tế`,
    template: `%s | Quản trị thiết bị y tế`,
  },
  description: "Trang quản trị thiết bị, dụng cụ và vật tư y tế.",
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE.name,
    title: `${SITE.name} – ${SITE.tagline}`,
    description: `Thiết bị, dụng cụ và vật tư y tế tại TP. Hồ Chí Minh. Hotline ${SITE.phoneDisplay}.`,
    url: "/",
  },
  twitter: { card: "summary", title: SITE.name, description: SITE.tagline },
  robots: { index: false, follow: false },
};

// Mã xác minh Google Search Console và favicon lấy từ trang quản trị (Cấu hình chung, Logo & Favicon).
const ICON_TYPE: Record<string, string> = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", gif: "image/gif", avif: "image/avif" };

export async function generateMetadata(): Promise<Metadata> {
  await pullDb();
  const { name } = siteIdentity();
  const token = gscToken(getCompany().searchConsole);
  const { favicon } = getBranding();
  const meta: Metadata = {
    ...baseMetadata,
    title: { default: `${name} – Quản trị`, template: `%s | Quản trị ${name}` },
    applicationName: name,
    openGraph: { ...baseMetadata.openGraph, siteName: name, title: `${name} – ${SITE.tagline}` },
    twitter: { card: "summary", title: name, description: SITE.tagline },
    ...(token ? { verification: { google: token } } : {}),
  };
  if (!favicon) meta.icons = { icon: "/icon.svg" };
  else {
    const type = ICON_TYPE[favicon.split(".").pop() ?? ""];
    meta.icons = { icon: [{ url: favicon, ...(type ? { type } : {}) }], shortcut: favicon, apple: favicon };
  }
  return meta;
}

const THEME_INIT = `try{var t=localStorage.getItem('adm-theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-adm-theme',t)}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Font Awesome (bản miễn phí) cho biểu tượng nút mạng xã hội do quản trị dán mã. Có thể tự host để không phụ thuộc CDN. */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
