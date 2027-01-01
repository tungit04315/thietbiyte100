import Link from "next/link";

const P: Record<string, string> = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  chat: "M4 5h16v11H9l-5 4V5Zm4 5h8",
  mail: "M3 6h18v12H3V6Zm0 1 9 7 9-7",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c1-5 4-6 8-6s7 1 8 6",
  cart: "M3 4h2l2.5 12h11l2-9H6M9 20h.01M17 20h.01",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  down: "m6 9 6 6 6-6",
  up: "M12 19V5m-6 6 6-6 6 6",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-2.500 6.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700m0 3h.010",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9c.5-4 2.500-6 6-6s5.500 2 6 6M16 5.500a3 3 0 0 1 0 5.500m2 3.500c2 .800 3 2.500 3 5.500",
  shield: "M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6l-8-3Zm-3.500 9 2.500 2.500 4.500-5",
  pin: "M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Zm0-9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
};
export const Icon = ({ n, className = "size-5" }: { n: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={P[n]} />
  </svg>
);

export const Mark = ({ className = "size-11" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path d="M24 2 5 9v14c0 12 8 19.5 19 23 11-3.5 19-11 19-23V9L24 2Z" fill="#1769D2" /><path d="M24 2 43 9v14c0 12-8 19.5-19 23V2Z" fill="#FFA51F"/>
    <path d="M24 36C14 30 11 24 11 19.500c0-4 3-6.500 6.500-6.500 3 0 5 1.500 6.500 4 1.500-2.500 3.500-4 6.500-4 3.500 0 6.500 2.500 6.500 6.500C37 24 34 30 24 36Z" fill="#fff" />
    <path d="M10 24h8l3-6 5 11 3-5h9" fill="none" stroke="#21B8D5" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Logo({ name, tagline, image, light }: { name: string; tagline: string; image?: string; light?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label={`${name}, về trang chủ`}>
      {image ? <img src={image} alt="" className="h-10 w-auto max-w-28 shrink-0 object-contain sm:h-11" /> : <Mark className="size-10 shrink-0 sm:size-11" />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate text-base font-extrabold uppercase sm:text-lg ${light ? "text-white" : "text-navy"}`}>{name}</span>
        <span className={`block truncate text-xs ${light ? "text-sky" : "text-blue"}`}>{tagline}</span>
      </span>
    </Link>
  );
}

export function Crumbs({ items, base }: { items: [string, string?][]; base: string }) {
  const all: [string, string?][] = [["Trang chủ", "/"], ...items];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, ...(href ? { item: base + href } : {}) })) };
  return (
    <nav aria-label="Đường dẫn" className="wrap py-4 text-sm text-ink/70">
      <ol className="flex flex-wrap gap-x-2">
        {all.map(([name, href], i) => (
          <li key={name} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href && i < all.length - 1 ? <Link href={href} className="hover:text-blue">{name}</Link> : <span>{name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
