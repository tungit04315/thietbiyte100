import Link from "next/link";

export const metadata = { title: "Không tìm thấy trang (404)", robots: { index: false } };
export default function NotFound() {
  return (<div className="wrap py-24 text-center"><h1 className="h1">Không tìm thấy trang này</h1><p className="mt-3">Đường dẫn có thể đã đổi hoặc sản phẩm không còn hiển thị.</p><div className="mt-6 flex justify-center gap-3"><Link className="btn btn-primary" href="/san-pham/">Xem sản phẩm</Link><Link className="btn btn-ghost" href="/">Về trang chủ</Link></div></div>);
}
