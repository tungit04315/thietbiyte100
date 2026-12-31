import { meta, siteUrl } from "@/lib/data";
import { getShopData } from "@/lib/shop";
import { ContactForm } from "@/components/forms";
import { PageHead } from "@/components/sections";
import { Crumbs, Icon } from "@/components/ui";
import { Zalo } from "@/components/zalo";
import { tel } from "@/lib/format";

export const metadata = meta("Liên hệ tư vấn và đặt hàng thiết bị y tế", "Hotline, Zalo, email và địa chỉ để được tư vấn thiết bị, dụng cụ và vật tư y tế.", "/lien-he/");

export default async function Page() {
  const { site } = await getShopData();
  return (
    <>
      <Crumbs base={siteUrl} items={[["Liên hệ"]]} />
      <PageHead title="Liên hệ tư vấn và đặt hàng" />
      <div className="wrap grid gap-8 pb-16 lg:grid-cols-2">
        <div>
          <ul className="grid gap-4 text-lg">
            <li className="flex gap-3"><Icon n="phone" className="size-7 text-blue" /><a href={tel(site.hotline)} className="font-bold text-navy">{site.hotline}</a></li>
            <li className="flex gap-3"><Icon n="chat" className="size-7 text-blue" /><Zalo className="text-left font-bold text-navy">Zalo {site.zalo}</Zalo></li>
            <li className="flex gap-3"><Icon n="mail" className="size-7 text-blue" /><a href={`mailto:${site.email}`} className="break-all">{site.email}</a></li>
            <li className="flex gap-3"><Icon n="pin" className="size-7 shrink-0 text-blue" />{site.address}</li>
          </ul>
          <a className="btn btn-ghost mt-6" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}>Tìm địa chỉ trên Google Maps</a>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
