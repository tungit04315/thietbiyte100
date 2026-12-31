import Link from "next/link";
import { meta, siteUrl } from "@/lib/data";
import { PageHead } from "@/components/sections";
import { Crumbs } from "@/components/ui";

export const metadata = meta("Tài khoản", "Thông tin về tài khoản khách hàng và đối tác.", "/tai-khoan/", undefined, false);
export default function Page() {
  return (<><Crumbs base={siteUrl} items={[["Tài khoản"]]} /><PageHead title="Tài khoản khách hàng" text="Đăng nhập chưa được mở. Bạn vẫn đặt hàng và gửi yêu cầu báo giá mà không cần tài khoản." /><div className="wrap flex flex-wrap gap-3 pb-16"><Link className="btn btn-primary" href="/san-pham/">Mua hàng</Link><Link className="btn btn-ghost" href="/khach-mua-si/">Báo giá cho đối tác</Link></div></>);
}
